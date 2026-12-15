# Data, storage and sharing

## 1. Promise

Making something never needs an account. Everything is saved on the device first. Signing in with Google adds sync and share links. A person can always export everything and delete everything.

## 2. Local-first storage

| Store | Holds | Why |
| --- | --- | --- |
| IndexedDB | Records: creations, settings, history, tags | Structured, offline, fast queries |
| Origin Private File System | Large assets: images, audio, models, exports | Private, quick file access in workers |
| Cache Storage and service worker | The app shell and the last-used module | Offline start and fast repeat loads |
| Cookies | Only those listed in [privacy.md](privacy.md#2-cookies-and-similar-storage) | Sign-in and preferences |

Rules: versioned schemas with tested migrations, a storage quota meter in the Vault, a request for persistent storage after the first save, and no data lost on upgrade.

### Creative ways to keep and reuse

Make saving feel like part of making. Adopt these and add one or two that fit this app.

| Feature | What it does |
| --- | --- |
| **Pocket** | A one-tap "keep this" that drops the current element into a tray that follows the person across modules |
| **Stamp** | Save a palette, pose, recipe or preset as a reusable stamp, then apply it to anything |
| **Remix** | Open any creation, including a shared one, as a copy with its recipe intact and credit to the original |
| **Time scrub** | Scrub back through the history strip of a creation, and fork from any point |
| **Collections** | Group creations into shelves with a cover image |
| **Bundle** | A single file for a creation or a whole vault, with a hash, for export and import |
| **Drag, drop, paste** | Import by dropping a bundle or an image, or pasting from the clipboard |
| **Scan to receive** | Hand a creation to another device with a QR code, using the pairing channel, with no account |
| **Install anywhere** | The PWA is installable and opens offline with the last vault |
| **Quiet backup nudge** | After three creations, a gentle suggestion to sign in or export. Never a wall |

Tressloom names them for the craft. The bundle extension is **`.tress`**.

| Tressloom name | Pattern feature | What it does |
| --- | --- | --- |
| **Lock** | Pocket | Select strands and "Keep lock". The lock rides in a tray across modules and can be placed on any form, where it re-roots to the nearest surface |
| **Style** | Stamp | Save a brush recipe (lengths, curl, clumping, colours, the last brushes used) as a style, and apply it to any zone or form |
| **Tuning** | Stamp | Save a Strum scale and string settings and reuse it on any groom |
| **Remix** | Remix | Open any groom, including a shared one, as a copy with its comb history and credit to the original |
| **Comb history** | Time scrub | Scrub back through every brush stroke and Ask step, and fork a new groom from any point |
| **Salon** | Collections | Shelves of grooms with a cover portrait |
| **Bundle** | Bundle | One `.tress` file for a groom or the whole vault |
| **Curves out** | Export | Export strands as OBJ polylines, JSON curves or glTF lines for other 3D tools |
| **Drop a form** | Drag, drop, paste | Drop a `.glb` onto Ground, a `.tress` anywhere, or paste an image to snap a silhouette |
| **Scan to receive** | Scan to receive | Hand a groom to another device with a QR code over the pairing channel, no account |
| **Quiet backup nudge** | Quiet backup nudge | After three grooms, a gentle suggestion to sign in or export a `.tress` |

## 3. Cloud sync after Google sign-in

- Sync is opt-in. Sign in with Google (see [architecture.md](architecture.md#5-google-sign-in)), then choose what to sync.
- Records go to D1 and large assets to R2, addressed by content hash so duplicates are stored once.
- Conflicts: last writer wins per field, and a conflicting edit makes a "conflict copy" instead of overwriting.
- Delete means delete: removing a creation or the account purges D1 rows, R2 objects and cached images.
- A signed-out person who tries to save to the cloud is offered sign-in, plus the no-account options: download and export.

### Bundle format

A `.tress` file is a zip:

```text
manifest.json        { "format": "tress", "schemaVersion": 1, "id", "created", "app": "tressloom",
                       "files": [{ "path", "sha256", "bytes" }] }
records/*.json       forms, zones, grooms, styles, tunings, locks, loops, portraits, comb history
assets/forms/*.glb   form meshes, by content hash
assets/strands/*.bin guide-strand buffers (float32 points, fixed points per strand)
assets/audio/*.webm  rendered Strum loops
assets/images/*.png  portrait stills and covers
```

Importing reads the manifest first, rejects unknown major schema versions, checks every file's SHA-256 and size against the manifest, caps the total at 200 MB, and never runs code or loads remote URLs from a bundle. A `.glb` inside a bundle passes the same validator as a direct import.

**Open exports (R26):** PNG still (up to 4096 px), WebM loop (six seconds, 30 fps), OBJ polylines (`l` records per strand), JSON curves (`{ strands: [[x, y, z], ...] }` with units), and a glTF of the form with strands as a `LINE_STRIP` mesh.

## 4. Share links and OG images

Every view where something is made has a **Share** button in the module header. It shares a card of the creation.

### What happens on Share

1. The app renders the card locally (a still, plus an optional short loop).
2. If the person is signed in, the card is uploaded and gets a short public id. If not, the app offers **Sign in with Google to get a link**, or **Download the card** and **Copy the bundle** as no-account options.
3. The person picks visibility: **Unlisted link** (default) or **Private**.
4. The share sheet shows the link, a QR code, the system share dialog, a copy button and an "Unshare" button.

### Share page

`/s/{id}` is a fast, server-rendered page with the card, title, a playable preview when relevant, a "Remix" button and a link home. It sets full Open Graph and Twitter Card tags:

```html
<meta property="og:title" content="Title of the creation">
<meta property="og:description" content="Made with the app">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.invalid/s/abc123">
<meta property="og:image" content="https://example.invalid/og/abc123.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Short description of the creation">
<meta name="twitter:card" content="summary_large_image">
```

The host in the example is a placeholder and will be the deployed domain.

### OG image pipeline

- An edge Worker renders `/og/{id}.png` at **1200 by 630**, with the creation's own art, a palette strip, the title, a module badge and the wordmark.
- Layout is written as markup and styles, converted to SVG with satori, then to PNG with resvg. Both ship WebAssembly, which the Workers runtime only accepts when imported statically at build time. Use Workers-ready wrappers and test that a PNG renders inside the Workers runtime.
- Fonts are subset and bundled, never fetched at request time.
- Art comes from R2 by content hash. Output is cached at the edge and in R2 keyed by `content hash + template version`.
- Keep the PNG under 300 KB. Provide a plain fallback image when rendering fails. Pre-render on first share so crawlers never wait on a cold render.
- Alt text is generated from the title and module.

### Controls and safety

- Share ids are random and unguessable (at least 64 bits) and not sequential.
- **Unshare** deletes the share row and purges cached images and pages.
- Turnstile protects share creation. Rate limits apply per account and per network.
- User text in OG images is escaped and length-limited. The renderer fetches no remote images.
- Each share page has a "Report" link that creates a moderation record.

## 5. Per-module sharing table

| View | What is shared | OG image shows |
| --- | --- | --- |
| Groom | The groom card and a remixable recipe | The groom lit in its palette, a zone colour strip, title, module badge and wordmark |
| Strum | The loop (sound and motion) | The groom with a waveform ribbon, tuning name, module badge and wordmark |
| Portrait | The still or loop | The portrait itself, title, light name, module badge and wordmark |
| Vault (Salon) | A salon contact sheet | Up to six cover portraits in a grid, salon name and wordmark |

Ground and Ask create no shareable item on their own; their work is part of the groom.

## 6. Privacy of saved data

Saved data is the person's. It is not used to train models, sold or shown to others unless they share it. Details and retention are in [privacy.md](privacy.md).
