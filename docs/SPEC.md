# Tressloom specification

**Spec version:** 0.1.0 (draft) · **Status:** ready to build · **Scope:** specification only, no application code

## 1. Summary

Tressloom is an installable web app for **strand art**. A person picks or imports a form, paints where strands grow, and grooms thousands of glowing strands that hang, sway and spring back with real physics. They sculpt by hand with brushes, by voice through an on-device command layer that shows where it will act before it acts, or with a paired phone used as a physical comb. Every strand is also a plucked string, so a groom is an instrument that sings when combed or blown. The result is saved on the device first (IndexedDB and OPFS), exported as a `.tress` bundle or as curves, synced after Google sign-in, and shared as a link with a 1200 by 630 OG card of the groom. It runs on Cloudflare Workers, with the GPU work on the device. It combines strand grooming from [mesh-2-hair](https://github.com/vibegameengine/mesh-2-hair), local voice control from [localdive](https://github.com/EschatiaLabs/localdive) and phone pairing from [matter](https://github.com/current/matter) (see [product.md](product.md#inspired-by)).

## 2. Principles

1. **Local-first.** Creating never requires an account. Signing in only adds sync and sharing.
2. **Every creation is shareable.** Each view where something is made has a share link with an image of that creation.
3. **Sensors are a bonus, never a gate.** Gyro, camera and mic enrich the experience and always have a touch, pointer or keyboard fallback.
4. **Desktop leads, phone joins.** Where a big screen is better, the phone pairs as controller and sensor.
5. **Plain words.** Any control that needs more than three words to explain gets an "i". Every module has an "i" in its top-right corner.
6. **Fast and measured.** Budgets are enforced in CI. Telemetry is cookieless and aggregate.
7. **Tested or not shipped.** A build that fails unit, e2e or smoke tests does not ship.

## 3. Requirement traceability

Every standing rule maps to a section. A build is not complete until each row is satisfied. The rule text lives in [RULES.md](https://github.com/maximusmaximus/loomhouse/blob/main/RULES.md). Add spec-specific rows below row 21.

| # | Requirement | Where it is specified |
| --- | --- | --- |
| R1 | Spec only, in a new clean repo, read by a coding agent. No Pages site here | This repo; [README](../README.md), [AGENTS.md](../AGENTS.md) |
| R2 | Combines two or more source projects | [product.md](product.md#why-these-projects) |
| R3 | "Inspired by" section naming the source repos | [README](../README.md#inspired-by), [product.md](product.md#inspired-by) |
| R4 | Repo name is one word | **Tressloom** |
| R5 | Best UI and UX practice across all viewports | [ux.md](ux.md#2-viewports-and-layout), [ux.md](ux.md#3-design-system) |
| R6 | "i" for items needing more than three words; "i" top-right of each module | [ux.md](ux.md#4-the-i-info-rule) |
| R7 | Creative, easy storage and reuse of data | [data-and-sharing.md](data-and-sharing.md#2-local-first-storage) |
| R8 | Share links with an OG image of the creation on every create view | [data-and-sharing.md](data-and-sharing.md#4-share-links-and-og-images) |
| R9 | The **built app** has a GitHub Pages view (demo or landing). This spec repo has none | [pages-view.md](pages-view.md) |
| R10 | Gyro, camera, mic and other sensors with fallbacks | [ux.md](ux.md#6-sensors-and-fallbacks) |
| R11 | Pairing a phone when desktop is preferred | [ux.md](ux.md#7-device-pairing), [architecture.md](architecture.md#6-pairing-protocol) |
| R12 | Google login wherever data is saved | [architecture.md](architecture.md#5-google-sign-in) |
| R13 | Full, simple animated logo for loading, with special effects | [logo-loading.md](logo-loading.md) |
| R14 | Load-time optimization and telemetry | [performance-telemetry.md](performance-telemetry.md) |
| R15 | Cloudflare Workers and related services, with architecture diagram | [architecture.md](architecture.md#2-architecture-diagram) |
| R16 | Clear terms: what is used and collected | [privacy.md](privacy.md#1-what-is-used-and-what-is-collected) |
| R17 | Cookies where they help the person | [privacy.md](privacy.md#2-cookies-and-similar-storage) |
| R18 | Always passes unit, e2e and smoke tests; CI fails otherwise | [testing.md](testing.md) |
| R19 | "Built from this spec" file, updated on every build | [BUILT.md](../BUILT.md), [build-process.md](build-process.md) |
| R20 | No personal information or device names anywhere | [build-process.md](build-process.md#privacy-of-the-spec-itself), enforced by `npm run check` |
| R21 | Researched and cited | [references.md](references.md) |
| 22 | Strands stay inextensible: segment length error under 0.5 percent at every quality tier, on WebGPU and on the WebGL 2 fallback | [product.md](product.md#groom-sculpt-strands-with-brushes-and-physics), [testing.md](testing.md#app-specific-unit-tests) |
| 23 | Voice never leaves the device: speech recognition runs only with on-device processing, otherwise typing is offered. No cloud recogniser | [product.md](product.md#ask-say-what-you-want-see-it-first), [privacy.md](privacy.md#1-what-is-used-and-what-is-collected) |
| 24 | Ask shows before it acts: every voice or typed command draws its target first, and below the confidence threshold it asks with lettered cards | [ux.md](ux.md#ask-show-then-act) |
| 25 | Strum is in tune: plucked strands are within 3 cents of the chosen scale | [product.md](product.md#strum-the-groom-is-an-instrument), [testing.md](testing.md#app-specific-unit-tests) |
| 26 | Open exports: PNG, WebM loop, OBJ polylines, JSON curves and a glTF of the form with strands as lines | [data-and-sharing.md](data-and-sharing.md#bundle-format) |

## 4. Technology decisions at a glance

Defaults below are the pattern's. Change a row only with a reason, and write the reason in [references.md](references.md#what-the-research-changed-in-this-spec).

| Area | Decision | Why |
| --- | --- | --- |
| Language | TypeScript, strict mode | Safety across Workers and client |
| App shell | Vite, React and a small router; route-level code splitting | Fast builds, wide ecosystem, easy lazy modules |
| Styling | CSS custom properties from design tokens, container queries, Tailwind CSS for utilities | One token source for every viewport |
| Components | Accessible headless primitives (Radix UI style) with our own skin | Keyboard and screen-reader behaviour for free |
| 2D art | Canvas 2D and OffscreenCanvas in a Worker | Pixel-exact work off the main thread |
| 3D scene (if needed) | Three.js WebGPURenderer with automatic WebGL 2 fallback | One scene, two backends |
| Audio (if needed) | Web Audio API with an AudioWorklet | Low-latency generative sound |
| Local data | IndexedDB for records, Origin Private File System for large assets | Offline, private, fast |
| Cloud | Cloudflare Workers, D1, R2, KV, Durable Objects, Turnstile, Analytics Engine | One platform, edge latency, low ops |
| Auth | Sign in with Google (Google Identity Services), ID token verified in a Worker | Required wherever data is saved |
| OG images | Worker that renders SVG to PNG with satori and resvg compiled as static WASM | Works inside the Workers runtime |
| Tests | Vitest, Playwright, axe, Lighthouse CI, post-deploy smoke tests | Covered in [testing.md](testing.md) |

Rows added for Tressloom:

| Area | Decision | Why |
| --- | --- | --- |
| Strand simulation | Dynamic Follow-The-Leader (DFTL) position-based strands: guide strands simulated in a Three.js TSL compute pass, render strands interpolated from guides. CPU fallback runs the same solver in a Worker on fewer guides | Inextensible in one iteration per step, stable at 60 Hz, one solver for both backends |
| Strand rendering | Instanced camera-facing ribbons read straight from the simulation storage buffer, with an anisotropic (Kajiya-Kay style) highlight and root-to-tip colour in a TSL node material | No CPU copy per frame; one material for WebGPU and WebGL 2 |
| Form import | GLTFLoader with meshopt and KTX2 decoders registered, 50 MB limit, validated before parse | Small decoders, fast loads, safe failure |
| Voice | Web Speech API with `processLocally = true`, `available()` and `install()` for the language pack, then a small command grammar in the app | Speech stays on the device; nothing to host |
| Hand comb (optional) | MediaPipe Hand Landmarker in a Worker, VIDEO mode, GPU delegate with CPU fallback, model loaded only after camera permission | Index-finger tip becomes the comb without a mouse |
| String sound | Karplus-Strong plucked strings in one AudioWorklet with fractional (all-pass) delay | Sample-free, tiny, and tunable to the cent |
| Loop export | WebCodecs `VideoEncoder` to WebM where available, `MediaRecorder` otherwise | Smooth six-second loops without a server |

## 5. Definition of done for anything built from this spec

A build is done only when all of these hold. They are also release gates in CI.

- [ ] Every traceability row above is satisfied for the modules built.
- [ ] Unit, e2e (desktop, phone and tablet projects) and smoke tests pass in GitHub Actions. See [testing.md](testing.md).
- [ ] Accessibility checks pass with no serious or critical violations.
- [ ] Performance budgets in [performance-telemetry.md](performance-telemetry.md) pass in CI.
- [ ] Privacy page matches the real data flows, and the cookie list matches the cookies set in a test.
- [ ] The animated loading logo ships, with a reduced-motion variant.
- [ ] The built app's repo has a GitHub Pages view that deploys and returns HTTP 200. See [pages-view.md](pages-view.md).
- [ ] Share links render a valid 1200 by 630 OG image for a sample creation.
- [ ] [BUILT.md](../BUILT.md) is updated in the same pull request.

## 6. Non-goals

- No marketplace, payments or ads in version 0.1.
- No public social feed. Sharing is by link only.
- No required AI service. Any AI feature is optional and off by default.
- No native apps. The PWA is the product.

- No photoreal human hair or digital-human pipeline. Tressloom is stylised strand art.
- No Alembic or game-engine groom export in 0.1. Exports are open and simple (see R26).
- No cloud speech recognition and no voice cloning. Ask controls only the Tressloom canvas, never the computer.
- No automatic hair extraction from photos or AI-generated busts in 0.1. Zones are painted by hand.

## 7. Open questions for the first build

**Ships first:** Ground, Groom and Portrait with Vault (the core make, keep and share loop), on WebGPU with the WebGL 2 fallback. Then Strum, then pairing for Groom, then Ask.

Open decisions:

1. Strand counts per quality tier: confirm the proposed 2,000 / 10,000 / 40,000 render strands against measured frame time on a mid-range phone.
2. Whether Ask's grammar is enough on its own, or an optional on-device small language model should parse free speech in a later version (it must stay off by default).
3. Whether a shared groom's share page plays a live, lightweight strand preview or only the loop video.
