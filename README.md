# Tressloom

> Comb glowing strands onto any shape by hand, voice or a paired phone, and hear them sing as they move.

**Tressloom** is a **specification-only** repository for a web application. There is no application code here. The spec is the product. Anything built from it is listed in [BUILT.md](BUILT.md).

[![CI](https://github.com/maximusmaximus/tressloom/actions/workflows/ci.yml/badge.svg)](https://github.com/maximusmaximus/tressloom/actions/workflows/ci.yml)

Generated with the [Loomhouse pattern](https://github.com/maximusmaximus/loomhouse) on 2026-12-15. The standing rules every spec follows are in [RULES.md](https://github.com/maximusmaximus/loomhouse/blob/main/RULES.md).

**Intended builder:** [Google Antigravity](https://antigravity.google/), the agentic IDE. Point it at this repo. [AGENTS.md](AGENTS.md) tells a coding agent how to read the spec and what must pass before anything counts as done. This repo is read as Markdown and has no website of its own.

## The idea in one minute

You pick a form (a pebble, a bust, a word, your own 3D model), paint where strands grow, then comb, cut, curl and puff thousands of glowing strands that move with real physics. You can do it by hand, by speaking to the canvas, or with a paired phone used as a comb. Every strand is also a string: combing plucks it, breath blows through it, and the groom becomes an instrument. Freeze it as a portrait or loop and share it with a link.

| Module | What you do | Phone sensors it can use | Best device |
| --- | --- | --- | --- |
| **Ground** | Pick or import a form, then paint the zones where strands grow and the way they flow | Camera (snap a silhouette) | Any |
| **Groom** | Grow strands and sculpt them with Comb, Cut, Curl, Puff, Pinch and Smooth brushes, with live physics | Gyro (gravity and sway), touch pressure, camera (hand comb) | Desktop with a paired phone |
| **Ask** | Say or type what you want ("comb the left side up"); it shows where it will act, then acts or asks | Microphone (on-device speech only) | Desktop or tablet |
| **Strum** | Tune each zone to a scale; combing plucks strands, breath and tilt blow wind through them; record a loop | Microphone (breath level), gyro | Any, best with headphones |
| **Portrait** | Light the groom, frame a still or a six-second loop, export it and share a card | Gyro (orbit the light) | Any |
| **Vault** | Keep, reuse, export and import everything, and sync after Google sign-in | None | Any |

## Inspired by

Ideas only, no code. From the Top Product Research daily list of top new GitHub repos for 2026-12-15.

| Repo | One word | What inspired us |
| --- | --- | --- |
| [vibegameengine/mesh-2-hair](https://github.com/vibegameengine/mesh-2-hair) | **Strands** | Growing real strand curves from zones and root-flow markers on a mesh, sculpting them with comb, cut, puff and pinch brushes, and live inextensible strand physics on WebGPU |
| [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive) | **Voice** | Talking to the screen with speech that stays on the device, a "show me" pointer ring before anything happens, and a confidence threshold below which it asks instead of acting |
| [current/matter](https://github.com/current/matter) | **Remote** | Pairing a phone or another browser with a link so it becomes a companion surface, and questions that need you shown first as lettered answer cards |

## Documentation

| Doc | What is inside |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Instructions for a coding agent building from this spec |
| [docs/SPEC.md](docs/SPEC.md) | Start here: summary, requirement traceability, definition of done |
| [docs/product.md](docs/product.md) | Concept, modules, personas, inspired-by credits, choice rationale |
| [docs/ux.md](docs/ux.md) | Viewports, design tokens, components, the "i" info rule, sensors, pairing |
| [docs/data-and-sharing.md](docs/data-and-sharing.md) | Local-first storage, sync, export and import, share links, OG images |
| [docs/architecture.md](docs/architecture.md) | Cloudflare architecture, APIs, data model, security, Google sign-in |
| [docs/privacy.md](docs/privacy.md) | Terms and privacy: what is used and collected, every cookie |
| [docs/performance-telemetry.md](docs/performance-telemetry.md) | Load budgets and privacy-friendly telemetry |
| [docs/logo-loading.md](docs/logo-loading.md) | The animated loading logo and its effects |
| [docs/testing.md](docs/testing.md) | Unit, e2e and smoke tests, the CI pipeline, release gates |
| [docs/pages-view.md](docs/pages-view.md) | The GitHub Pages demo or landing page the built app must have |
| [docs/build-process.md](docs/build-process.md) | What to do each time something is built from this spec |
| [docs/references.md](docs/references.md) | Researched sources behind the choices |

## Built from this spec

Nothing has been built yet. See **[BUILT.md](BUILT.md)**. Every time anything is built from this spec, add it there in the same pull request. CI checks that the file is well-formed.

## Repo layout

```text
README.md            overview, inspired by, links
AGENTS.md            how a coding agent builds from this spec
BUILT.md             tools built from this spec (keep updated)
LICENSE              MIT
docs/                the specification, split by topic
scripts/             repo checks (the only code here)
.github/workflows/   ci.yml (markdown lint, links, BUILT.md check, privacy scan)
```

## Checks on this repo

```sh
npm ci
npm run check   # markdown lint, relative links, BUILT.md format, privacy scan
```

## License

[MIT](LICENSE). The specification may be reused freely. Credits to inspiring projects remain in place.
