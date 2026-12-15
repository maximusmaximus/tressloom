import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function markdownFiles() {
  const out = ["README.md", "AGENTS.md", "BUILT.md"];
  const walk = (dir) => {
    for (const name of readdirSync(join(ROOT, dir)).sort()) {
      const p = join(dir, name);
      if (statSync(join(ROOT, p)).isDirectory()) walk(p);
      else if (name.endsWith(".md")) out.push(p);
    }
  };
  walk("docs");
  return out;
}

export const read = (p) => readFileSync(join(ROOT, p), "utf8");
export const exists = (p) => existsSync(join(ROOT, p));

/** GitHub-style heading slug. */
export function slug(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-");
}

/** Remove fenced code blocks so their contents are not parsed as prose. */
export function stripFences(md) {
  return md.replace(/^(\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "");
}

export function headingSlugs(md) {
  const seen = new Map();
  const slugs = new Set();
  for (const m of stripFences(md).matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
    const base = slug(m[1].replace(/\x60/g, ""));
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    slugs.add(n === 0 ? base : base + "-" + n);
  }
  return slugs;
}

export { join, dirname, resolve, relative };
