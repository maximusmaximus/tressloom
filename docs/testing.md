# Testing, CI and release gates

**Rule:** anything built from this spec must always pass **unit tests, end-to-end tests and smoke tests**. The pipeline is set up so a failure blocks the merge and the deploy. A build that is red is not "built" and must not be listed as Live in [BUILT.md](../BUILT.md).

## 1. Test layers

| Layer | Tool | What it proves | Runs |
| --- | --- | --- | --- |
| Static | TypeScript strict, ESLint, Prettier check, markdown lint | Code and docs are well-formed | Every push |
| Unit | Vitest (Node and happy-dom; browser mode for canvas, audio and component tests; Workers pool for Worker code) | Pure logic and components work | Every push |
| Component and a11y | Vitest browser mode with a component catalogue, axe-core | Components behave and have no serious a11y violations | Every push |
| End-to-end | Playwright with desktop, phone and tablet projects, and Chromium, WebKit and Firefox | Real user journeys work in real browsers | Every pull request |
| Visual | Playwright screenshot comparisons for tokens, loader final frame, OG images | No unintended visual change | Every pull request |
| Performance | Lighthouse CI and bundle-size budgets | Budgets in [performance-telemetry.md](performance-telemetry.md) hold | Every pull request |
| Smoke | Small Playwright suite against a deployed preview, staging and production | The deployed thing is alive and wired up | After every deploy, plus scheduled |

## 2. What must be covered

### Standing unit tests

- Data layer: schema migrations, bundle export then import round-trip, hash validation, conflict-copy logic, quota maths.
- **Info rule lint:** every control label of more than three words has an info registry entry, every module has a top-right info button, no registry entry is empty.
- **Privacy lint:** the cookie names set in a test match the table in [privacy.md](privacy.md).
- Worker routes: auth verification (valid, expired, wrong audience, wrong nonce), share create and revoke, pairing room lifecycle and rejection of a third peer, metrics payload validation, OG renderer returns a 1200 by 630 PNG.
- Logo: the loader component renders the static final frame under reduced motion.
- Sensor smoothing and dead zones, with recorded sample streams.

### App-specific unit tests

| Module | Tests |
| --- | --- |
| Ground | Root scattering is Poisson-disk with the requested density per zone; mirror painting is symmetric across the centre line; the `.glb` validator rejects files over 50 MB, non-glTF data and external URIs; word-to-form produces a closed mesh |
| Groom | DFTL solver keeps every segment within 0.5 percent of rest length over 600 steps on both GPU (TSL compute, in browser mode) and CPU paths (R22); roots never move; brushes: Comb moves tips along the stroke, Cut never shortens below the minimum, Curl adds the requested turns, Puff raises root angle, Smooth reduces curvature; tier drop after sustained over-budget frames |
| Ask | Grammar maps a table of 200 sample phrases to intents (brush, zone, direction, amount); confidence under threshold returns lettered choices; destructive intents always ask; "stop" cancels during the preview; recognition is never started unless `processLocally` is true and `available()` reports available (R23) |
| Strum | Karplus-Strong pitch with all-pass fractional delay is within 3 cents of the target for every note of every preset scale at 44.1 and 48 kHz (R25); breath level maps to wind with a dead zone; the loop recorder stores events and replays them deterministically |
| Portrait | Still export dimensions and colour space; loop export picks WebCodecs or MediaRecorder; OG card layout for each module |
| Vault | `.tress` export then import round-trip is lossless; tampered hash, unknown major schema and oversize bundles are rejected; OBJ, JSON and glTF curve exports parse back to the same points within 1e-5 (R26) |

### Standing end-to-end journeys (Playwright)

| Journey | Devices |
| --- | --- |
| First visit shows loader, reaches home, no console errors | Desktop, phone, tablet |
| Create something in each module and see the result | Desktop, phone |
| Save locally, reload offline, the creation is still there | Desktop, phone |
| Export a bundle, wipe storage, import it, the creation is restored | Desktop |
| Sign in with a test identity (a stubbed Google flow), sync, open on a second context | Desktop |
| Share: press Share, link is shown, the share page has correct OG tags, the OG image loads and is 1200 by 630 | Desktop, phone |
| Sensor flows: fake camera and microphone devices, a mocked orientation event stream, a permission denied path with graceful fallback | Phone |
| Pairing: two browser contexts, desktop shows code, phone joins, orientation messages drive the view, unpair works | Desktop plus phone |
| Info rule: open the "i" on a module and on a long-label control, close with Escape, focus returns | All |
| Cookie consent: decline preferences, only the necessary items are set; accept, the preferences cookie appears | Desktop |
| Reduced motion: loader shows the static frame, effects are off | Desktop |
| Accessibility: axe on every main view in light, dark and high contrast | Desktop, phone |

Tressloom journeys:

| Journey | Devices |
| --- | --- |
| Pick Pebble, paint a zone, Grow, Comb, and the strand count and history update | Desktop, phone, tablet |
| Force the WebGL 2 fallback (no WebGPU) and the same groom renders and combs | Desktop |
| Ask with on-device speech stubbed as unavailable: the command field appears; typing "comb the left side up" shows the ring, then acts | Desktop |
| Ask with a low-confidence phrase: lettered cards appear, choosing B runs it, Undo restores | Desktop, phone |
| Strum with the microphone denied: combing still plucks and the wind slider works | Phone |
| Pairing: the phone context sends orientation and touch; the desktop brush follows and combs | Desktop plus phone |
| Hand comb with a fake camera stream and a stubbed landmark result moves the brush | Desktop |
| Remix a shared groom: the copy opens with its history and a credit line | Desktop |
| Export OBJ, JSON and glTF curves and a `.tress`, and re-import the bundle | Desktop |

Techniques: use the browser's fake media stream flags for camera and mic, an init script to dispatch orientation events, route interception for Google and Turnstile test keys, and traces and video on first retry. Tests are independent, use role-based locators and avoid arbitrary waits.

### Smoke (post-deploy, under 2 minutes)

1. `GET /healthz` returns 200 with the release id.
2. Home loads, the loader appears then disappears, no console errors.
3. The service worker registers and the shell is cached.
4. `/privacy` and `/terms` load and list the cookies.
5. A sample share page returns OG tags and `/og/{sample}.png` returns a PNG of 1200 by 630 with a cache header.
6. A pairing room can be created and is rejected after expiry.
7. The metrics beacon returns 204.
8. The sign-in button renders and the Google script is **not** requested before the click.
9. The GitHub Pages view returns 200 and contains the product name.

## 3. CI pipeline (GitHub Actions)

The app repo uses this pipeline. This is a **template** for builds, not an active workflow in this spec repo. Job names are the required status checks for the main branch.

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
permissions:
  contents: read
jobs:
  static:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm run lint:docs
  unit:
    needs: static
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run test:unit -- --coverage
      - uses: actions/upload-artifact@v7
        with: { name: coverage, path: coverage }
  build:
    needs: static
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run build && npm run budget && npm run build:pages
      - uses: actions/upload-artifact@v7
        with: { name: dist, path: dist }
  e2e:
    needs: [unit, build]
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        project: [desktop-chromium, phone-webkit, tablet-chromium, desktop-firefox]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npx playwright install --with-deps
      - uses: actions/download-artifact@v8
        with: { name: dist, path: dist }
      - run: npx playwright test --project=${{ matrix.project }}
      - uses: actions/upload-artifact@v7
        if: failure()
        with: { name: trace-${{ matrix.project }}, path: test-results }
  lighthouse:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - uses: actions/download-artifact@v8
        with: { name: dist, path: dist }
      - run: npx lhci autorun
  preview-smoke:
    needs: [e2e, lighthouse]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npx wrangler deploy --env preview
        env: { CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }} }
      - run: npx playwright install --with-deps chromium
      - run: npm run test:smoke
        env: { SMOKE_BASE_URL: ${{ vars.PREVIEW_URL }} }
  gate:
    needs: [static, unit, build, e2e, lighthouse, preview-smoke]
    if: always()
    runs-on: ubuntu-latest
    steps:
      - name: Fail unless every required job succeeded
        run: |
          echo '${{ toJSON(needs) }}' | jq -e 'all(.[]; .result == "success")'
```

A separate deploy workflow runs only on the main branch, needs the `gate` job, deploys to staging, runs the smoke suite against staging and only then promotes to production, running smoke again. A failure at any step stops the release and rolls back to the previous version.

## 4. Branch protection and rules

- The `gate` job is the only required status check, and it requires every other job to succeed. Skipped counts as failed.
- No direct pushes to main. No bypass for administrators.
- Flaky tests are fixed or removed within a week, never retried silently more than once. Retries are reported.
- Coverage thresholds: 80 percent lines for unit-tested logic, 100 percent for the info lint, privacy lint and bundle round-trip.
- Dependency updates arrive as pull requests and run the same pipeline.

## 5. New repositories created from this spec

Every new repository that implements part of this spec must, **before its first public release**:

1. Contain the pipeline above (or stricter).
2. Show the CI badge in its README.
3. Have a green run on its default branch, linked from its entry in [BUILT.md](../BUILT.md).
4. Have unit, e2e and smoke tests that each contain at least one real assertion for every module it ships.

Never skip, weaken or delete a test to get green.

## 6. This spec repository

The spec repo itself has a small pipeline: markdown lint, a relative-link and anchor check, a template-marker check, a BUILT.md format check, a no-Pages check and a privacy scan (`npm run check`). It has no site build and no Pages deployment. It must stay green.
