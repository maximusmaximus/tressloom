# GitHub Pages view (a requirement for the built app)

> **Scope:** this document describes a requirement for the **app that is built from this spec**. This specification repository does **not** have a GitHub Pages site and must not get one. It is read directly as Markdown, mainly by a coding agent. `npm run check` fails if a Pages deploy is added here.

## Requirement

The built Tressloom app must have a **GitHub Pages view**: a static demo and landing page published from the app's own repository.

## What the Pages view contains

- A landing section with the product name, the one-line promise and the animated logo from [logo-loading.md](logo-loading.md), including its reduced-motion version.
- A short, sensor-free demo of one module that works with no account and no backend, using bundled sample data.
- Links to the live app, to the app's privacy and terms page, and to this specification.
- A "Generated with the Loomhouse pattern" credit and an "Inspired by" list.
- Open Graph and Twitter tags with a static social image, so links to the page unfurl well.
- Fast, accessible, mobile first, no cookies and no third-party scripts on the static page.

**Demo module: Groom**, in its CPU (Worker) mode with the Low tier, so it runs without WebGPU. Sample data: the **Pebble** form with a bundled "Meadow" groom (one zone, 1,500 strands) and the Comb, Curl and Cut brushes. Strum's "Pentatonic glow" tuning plays on comb after one tap to start audio. No camera, no microphone, no pairing and no account on the Pages view.

## Workflow plan (in the app's repository)

1. **Enable Pages** with the source set to "GitHub Actions", not a branch.
2. **CI** runs on every pull request: lint, unit, e2e and smoke tests, and a build of the Pages site. The Pages build is part of the required gate in [testing.md](testing.md).
3. **A Pages workflow** runs on pushes to the main branch and by hand: install, build the static view, configure Pages, upload the artifact and deploy. It needs the `pages: write` and `id-token: write` permissions and the `github-pages` environment. Use the official configure, upload-artifact and deploy actions.
4. **After deploy** a step fetches the Pages URL and fails unless it returns HTTP 200 and contains the product name.
5. **Smoke tests** in [testing.md](testing.md) include the Pages URL.
6. **Record it:** put the Pages URL in the app's README and in its row in [BUILT.md](../BUILT.md).

The live app itself is hosted on Cloudflare as described in [architecture.md](architecture.md). The Pages view is the public demo and landing page, not the app host.
