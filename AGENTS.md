# AGENTS.md

Instructions for a coding agent (Google Antigravity or any other) that is asked to build something from this specification.

This repository is **specification only**. It has no application code and no website of its own. Build the app in a **new repository**, not here. The only things you change here are [BUILT.md](BUILT.md) and, if a build teaches something, the spec docs.

## Reading order

1. [README.md](README.md): what Tressloom is, and the projects it is inspired by.
2. [docs/SPEC.md](docs/SPEC.md): summary, the **requirement traceability table**, technology decisions, definition of done.
3. [docs/product.md](docs/product.md): modules and what to build first.
4. [docs/ux.md](docs/ux.md): viewports, design system, the "i" info rule, sensors, device pairing.
5. [docs/data-and-sharing.md](docs/data-and-sharing.md): local-first storage, sync, export and import, share links and OG images.
6. [docs/architecture.md](docs/architecture.md): Cloudflare services, APIs, data model, Google sign-in, pairing protocol, security.
7. [docs/privacy.md](docs/privacy.md): the terms and privacy text and the exact cookie list.
8. [docs/performance-telemetry.md](docs/performance-telemetry.md): budgets and cookieless telemetry.
9. [docs/logo-loading.md](docs/logo-loading.md): the animated loading logo.
10. [docs/testing.md](docs/testing.md): test layers, CI pipeline template, release gates.
11. [docs/pages-view.md](docs/pages-view.md): the GitHub Pages demo or landing page the **built app** must have.
12. [docs/build-process.md](docs/build-process.md) and [docs/references.md](docs/references.md).

## Non-negotiable requirements

Every row of the traceability table in [docs/SPEC.md](docs/SPEC.md#3-requirement-traceability) applies to what you build. In short:

- Name the new repository with **one word** (no hyphens).
- Put an **Inspired by** section in the new repo's README naming and linking the source repos.
- Responsive UI for phone, tablet and desktop, accessible (WCAG 2.2 AA).
- The **"i" rule**: any control that needs more than three words to describe gets an "i"; every module has an "i" in its top-right corner.
- Local-first storage, with export and import. **Google sign-in** wherever data is saved to the cloud.
- A **share link with an OG image** of the creation on every view where something is created.
- A **GitHub Pages view** (demo or landing) **for the app you build**.
- Use gyro, camera and mic where they help, with fallbacks. Offer **phone pairing** where desktop is the preferred device.
- A simple **animated loading logo** with a reduced-motion version.
- Meet the load-time budgets and ship cookieless telemetry.
- Host on **Cloudflare** (Workers and related services).
- Publish clear terms and privacy that match what the app actually uses and collects, including each cookie. Use cookies where they help the person.
- **No personal information, secrets or device names** in any repository or file you create.

The full standing rules are in [RULES.md](https://github.com/maximusmaximus/loomhouse/blob/main/RULES.md).

## Definition of done

Nothing counts as done until **unit tests, end-to-end tests and smoke tests all pass** in CI on the default branch. Use the pipeline in [docs/testing.md](docs/testing.md) from the first commit, and make a failing test fail the build. Do not weaken, skip or delete a test to get green. If you cannot get green, report the failure and leave the status as Planned or Building.

## When you have built something

1. Open [BUILT.md](BUILT.md) in this repository and add a row for the tool: name, spec version, repo link, live URL, status, date (YYYY-MM-DD) and a link to the green CI run. Follow the instructions in that file.
2. Run `npm ci && npm run check` here. It must pass.
3. Commit and push (or open a pull request) with the BUILT.md change.
4. The [hub](https://github.com/maximusmaximus/loomhouse) lists this spec and its builds. It refreshes from BUILT.md; you do not need to edit the hub.
5. Tell the owner what you built and where it lives.

## Working rules for this repo

- Keep docs short and plain. Prefer tables over long prose.
- Do not add application code, a site, or a GitHub Pages setup to this repository.
- Do not commit personal information, device names, wallet addresses or secrets. `npm run check` scans for obvious ones.
