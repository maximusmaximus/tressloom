// Repo checks for a spec repository:
// required files, no TODO markers, Inspired by section, one-word name, no Pages site,
// traceability table, relative links and anchors, BUILT.md format, privacy scan.
// Set SPEC_ALLOW_TODO=1 to skip the TODO check (used only to test a fresh scaffold).
import { readdirSync, statSync } from "node:fs";
import { markdownFiles, read, exists, stripFences, headingSlugs, join, dirname, ROOT } from "./lib.mjs";

const errors = [];
const fail = (msg) => errors.push(msg);

// 1. Required files
for (const f of [
  "README.md", "BUILT.md", "LICENSE", "AGENTS.md", "package.json",
  "docs/SPEC.md", "docs/product.md", "docs/ux.md", "docs/data-and-sharing.md",
  "docs/architecture.md", "docs/privacy.md", "docs/performance-telemetry.md",
  "docs/logo-loading.md", "docs/testing.md", "docs/pages-view.md",
  "docs/build-process.md", "docs/references.md",
  ".github/workflows/ci.yml",
]) if (!exists(f)) fail("Missing required file: " + f);

const files = markdownFiles();

// 2. No unfilled template markers
if (process.env.SPEC_ALLOW_TODO !== "1") {
  for (const f of files) {
    const text = read(f);
    if (/TODO\(spec\)/.test(text)) fail(f + ": has an unfilled TODO(spec) marker");
    if (/\{\{[A-Z]+\}\}/.test(text)) fail(f + ": has an unreplaced template placeholder");
  }
}

// 3. One-word repo name, taken from package.json
try {
  const name = JSON.parse(read("package.json")).name.replace(/-spec$/, "");
  if (!/^[a-z]+$/.test(name)) fail("package.json: the spec name must be one lowercase word, got " + name);
} catch { fail("package.json: unreadable"); }

// 4. README has an Inspired by section naming at least two source repos
if (exists("README.md")) {
  const m = read("README.md").match(/^## Inspired by\s*$([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!m) fail("README.md: missing an '## Inspired by' section");
  else {
    const repos = new Set([...m[1].matchAll(/\]\(https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\)/g)].map((x) => x[1].toLowerCase()));
    if (repos.size < 2) fail("README.md: 'Inspired by' must link at least two source repos");
  }
}

// 5. A spec repo has no GitHub Pages site
for (const f of ["index.html", "docs/index.html", "CNAME", "_config.yml", "docs/CNAME"])
  if (exists(f)) fail("A spec repo must not have a Pages site, remove: " + f);
if (exists(".github/workflows")) {
  for (const w of readdirSync(join(ROOT, ".github/workflows"))) {
    if (/(deploy-pages|upload-pages-artifact|configure-pages)/.test(read(".github/workflows/" + w)))
      fail(".github/workflows/" + w + ": a spec repo must not deploy GitHub Pages");
  }
}

// 6. Traceability table in docs/SPEC.md has the standing rows
if (exists("docs/SPEC.md")) {
  const sec = read("docs/SPEC.md").match(/^## 3\. Requirement traceability\s*$([\s\S]*?)(?=^## )/m);
  if (!sec) fail("docs/SPEC.md: missing '## 3. Requirement traceability'");
  else {
    const rows = sec[1].split("\n").filter((l) => /^\|\s*R?\d+\s*\|/.test(l));
    if (rows.length < 21) fail("docs/SPEC.md: traceability table needs at least 21 rows, found " + rows.length);
  }
}

// 7. Relative links and anchors
const slugCache = new Map();
const slugsFor = (p) => {
  if (!slugCache.has(p)) slugCache.set(p, headingSlugs(read(p)));
  return slugCache.get(p);
};
for (const file of files) {
  const text = stripFences(read(file)).replace(/\x60[^\x60\n]*\x60/g, "");
  for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const href = m[1];
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [pathPart, anchor] = href.split("#");
    const target = pathPart === "" ? file : join(dirname(file), pathPart).replace(/\\/g, "/");
    if (!exists(target)) { fail(file + ": broken link " + href); continue; }
    if (anchor && target.endsWith(".md") && !slugsFor(target).has(anchor)) {
      fail(file + ": missing anchor #" + anchor + " in " + target);
    }
  }
}

// 8. BUILT.md format
{
  const built = read("BUILT.md");
  const a = built.indexOf("<!-- BUILT-TABLE-START -->");
  const b = built.indexOf("<!-- BUILT-TABLE-END -->");
  if (a < 0 || b < a) fail("BUILT.md: table markers missing or out of order");
  else {
    const rows = built.slice(a, b).split("\n").filter((l) => l.startsWith("|"));
    const header = ["Name", "Spec version", "Repo", "Live URL", "Status", "Date", "CI"];
    const cells = (l) => l.split("|").slice(1, -1).map((c) => c.trim());
    if (rows.length < 3) fail("BUILT.md: table needs a header, a separator and at least one row");
    else {
      if (cells(rows[0]).join() !== header.join()) fail("BUILT.md: header must be " + header.join(" | "));
      for (const r of rows.slice(2)) {
        const c = cells(r);
        if (c.length !== header.length) { fail("BUILT.md: row has wrong column count: " + r); continue; }
        if (/^_None yet_$/.test(c[0])) continue;
        if (c.some((x) => x === "")) fail("BUILT.md: every column must be filled: " + r);
        if (!/^(Planned|Building|Live|Retired)$/.test(c[4])) fail("BUILT.md: bad status in row: " + r);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(c[5])) fail("BUILT.md: date must be YYYY-MM-DD: " + r);
        if (c[4] === "Live" && !/\]\(https:\/\//.test(c[6])) fail("BUILT.md: a Live row needs a CI link: " + r);
      }
    }
  }
}

// 9. Privacy scan (generic patterns only). Reviewed by a person as well.
function walk(dir) {
  if (!exists(dir)) return [];
  const out = [];
  for (const name of readdirSync(join(ROOT, dir))) {
    const p = join(dir, name);
    if (statSync(join(ROOT, p)).isDirectory()) out.push(...walk(p));
    else if (/\.(md|html|css|mjs|js|json|ya?ml|svg|txt)$/.test(name)) out.push(p);
  }
  return out;
}
const scanFiles = [...files, "LICENSE", "package.json", ...walk("scripts"), ...walk(".github")];
const rules = [
  ["email address", /[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com)[A-Za-z0-9-]+\.[A-Za-z]{2,}/],
  ["wallet address", /\b0x[a-fA-F0-9]{40}\b/],
  ["private key block", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["token-like string", /\b(gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|xox[abprs]-[A-Za-z0-9-]{10,})\b/],
  ["private network address", /\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/],
  ["local path", /(\/home\/[a-z0-9_-]+\/|\/Users\/[A-Za-z0-9_-]+\/|C:\\Users\\)/],
  ["internal host name", /\b[a-z0-9-]+\.(local|lan|internal|ts\.net)\b/],
];
for (const f of new Set(scanFiles)) {
  if (f === "scripts/check-repo.mjs") continue; // contains the patterns themselves
  const text = read(f);
  for (const [name, re] of rules) {
    const m = text.match(re);
    if (m) fail(f + ": possible " + name + ": " + m[0]);
  }
}

if (errors.length) {
  console.error("Repo checks failed:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("Repo checks passed (" + files.length + " markdown files).");
