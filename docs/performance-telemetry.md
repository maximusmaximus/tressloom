# Performance and telemetry

## 1. Targets

Core Web Vitals are measured at the 75th percentile of real visits, split by phone and desktop. Targets are stricter than Google's "good" thresholds so there is headroom.

| Metric | Google "good" | Tressloom target (p75, mid-range phone on 4G) |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | 2.5 s or less | 2.0 s or less |
| Interaction to Next Paint (INP) | 200 ms or less | 150 ms or less |
| Cumulative Layout Shift (CLS) | 0.1 or less | 0.05 or less |
| Time to first byte | n/a | 200 ms or less from the edge |
| Logo to interactive | n/a | 2.5 s or less on phone, 1.5 s on desktop |

## 2. Budgets (enforced in CI)

| Item | Budget |
| --- | --- |
| Initial HTML plus critical CSS | 14 KB compressed, so it fits the first network round trips |
| Initial JavaScript (shell, router, loader) | 90 KB gzip |
| Ground (form picker, zone painting, word-to-form) | 120 KB gzip, plus the shared 3D chunk |
| Groom (brushes, solver, strand material) | 140 KB gzip, plus the shared 3D chunk |
| Ask (speech wrapper, grammar, cards) | 40 KB gzip; no model download by the app |
| Strum (AudioWorklet strings, tuning, recorder) | 50 KB gzip |
| Portrait (lights, framing, still and loop export) | 90 KB gzip |
| Vault (lists, bundle zip, curve exports) | 70 KB gzip |
| Hand comb model and runtime | Loaded only after camera permission, cached; 12 MB or less |
| Sample forms | 150 KB or less each, meshopt-compressed `.glb` |
| Strand frame time | p95 under 16.7 ms at the chosen tier; drop a tier after 2 s over budget |
| 3D chunk (if the app has one) | Loaded only when that module opens, 450 KB gzip, with the loading logo visible |
| Fonts | Two variable fonts, subset to used glyphs, 60 KB total, swap display |
| Images | AVIF or WebP with dimensions set, hero 60 KB or less |
| Logo | Inline SVG and CSS, 3 KB or less, paints before any script |
| Third-party scripts | None on first paint. Google and Turnstile load on demand |
| Long tasks on the main thread during load | None over 100 ms after first paint |

Budgets are written as a machine-readable file and checked by a size tool and Lighthouse CI on every pull request. A breach fails the build.

## 3. Techniques

**Network**

- Serve everything from the Cloudflare edge with HTTP/2 or HTTP/3, Brotli, and hashed immutable filenames cached for a year.
- Early hints and preload for the critical font and first chunk. Preconnect only to origins used on first paint.
- Speculation rules to prefetch the likely next module on idle or hover, never on data saver.
- Server-render share pages and the landing view so content paints before the app boots.

**Code**

- Route-level and module-level splitting. Heavy libraries (3D, audio worklets, tracking models) load on demand.
- Tree-shake, target modern browsers, no unneeded polyfills.
- Move image processing, audio analysis and tracking to workers and worklets so the main thread stays free.
- Defer non-critical work with idle callbacks and scheduling APIs. Yield during long loops.

**Assets**

- Precache the shell and the last-used module in a service worker. Stale-while-revalidate for sample assets.
- Prefer procedural assets generated in code over large downloads.
- Lazy-load models only after the permission that needs them is granted, and cache them.

**Rendering**

- Reserve space for every image and canvas to avoid layout shift. Use `content-visibility` for off-screen panels.
- Pick a graphics quality tier from device capability and measured frame time. Prefer WebGPU and fall back to WebGL 2 automatically.

**Loading experience**

- The animated logo is inline in the HTML and starts at first paint. See [logo-loading.md](logo-loading.md). Its progress tracks real loading, not a timer.

## 4. Telemetry: what is measured

Principle: **measure the app, not the person.** No user ids, no cross-visit identifiers, no cookies, no fingerprinting, no creation content.

| Group | Events and fields |
| --- | --- |
| Web Vitals | LCP, INP, CLS, plus TTFB and FCP, with the attribution target selector name only |
| Loading | Logo start, shell ready, first module ready, bytes transferred, cache hit or miss, service worker state |
| Module use | Module opened, create started, create finished, share pressed, link copied |
| Sensors | Permission asked, granted, denied, unsupported, per sensor. Never the values |
| Pairing | Code created, joined, connected path (direct or relay), time to connect, failures by category, latency bucket |
| Rendering | Graphics backend, quality tier, p50 and p95 frame time buckets, tier drops |
| Share and OG | Render time, cache hit, size bucket, failures |
| Errors | Error class, module, short stack signature, release id. No user text |
| Context (coarse) | Device class, viewport bucket, language, country from the edge, release id |

| Tressloom group | Events and fields |
| --- | --- |
| Ground | Form source (sample, word, glb, silhouette), import failures by category, zones count bucket |
| Groom | Grow pressed, brush used (name only), strand tier, physics on or off, solver backend (GPU or CPU), lock kept |
| Ask | On-device speech available, downloadable or unavailable; command intent category; confidence bucket; acted, asked or cancelled; undo within 5 s |
| Strum | Tuning chosen (preset name only), loop recorded, loop length bucket |
| Portrait | Light preset, export format, export time bucket |
| Vault | Bundle exported or imported, curve export format, sync on or off |

## 5. How it is measured

1. **Cloudflare Web Analytics** for cookieless page-level performance, enabled on all pages.
2. **web-vitals library** in the client collects metrics, queued and sent with `navigator.sendBeacon` on page hide to `POST /m`. Payloads are tiny, versioned and schema-validated.
3. The `api` Worker validates, drops anything unexpected, adds coarse edge context, and writes data points to **Workers Analytics Engine**. The write binding is write-only by design; a private dashboard reads with the SQL API.
4. **Sampling:** 100 percent of vitals, 10 percent of rendering frame data, errors rate-limited per session.
5. **Server-side logs and traces:** Workers observability with request ids and no user content.
6. **Synthetic checks:** Lighthouse CI on every pull request and a scheduled smoke run against production.
7. **Alerting:** a regression of more than 10 percent at p75 over a day, an error-rate spike, or a pairing success rate under 90 percent opens an issue.
8. **Opt-out:** Do Not Track and Global Privacy Control disable the beacon. A settings switch does too.
9. **Retention:** raw data points at most 90 days, aggregates kept longer without identifiers.

## 6. Reviewing performance

- Every release records a release id so metrics can be compared.
- Each pull request shows bundle size deltas and Lighthouse scores.
- A quarterly review checks budgets against real-user data and adjusts them.
