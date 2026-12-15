# Architecture

## 1. Overview

A static, installable front end served from Cloudflare, a small set of Workers for the API, sign-in, sharing, pairing, OG images and telemetry, and Cloudflare storage products for data. Work that can happen on the device stays on the device.

## 2. Architecture diagram

```mermaid
flowchart LR
  subgraph Device
    PWA[PWA shell and modules]
    IDB[(IndexedDB and OPFS)]
    SW[Service worker cache]
  end
  PWA --> IDB
  PWA --> SW
  PWA -->|HTTPS| EDGE[Cloudflare edge]
  EDGE --> ASSETS[Workers static assets]
  EDGE --> API[api Worker]
  EDGE --> OG[og Worker]
  API --> D1[(D1)]
  API --> R2[(R2)]
  API --> KV[(KV)]
  API --> AE[(Analytics Engine)]
  API --> PAIR[Durable Object pairing room]
  OG --> R2
  PWA -.->|WebRTC data channel| PHONE[Paired phone]
  PHONE -->|signaling| PAIR
  subgraph DeviceGPU[On the device]
    SIM[Strand solver: TSL compute or CPU Worker]
    VOICE[On-device speech and command grammar]
    HAND[Hand Landmarker Worker]
    AW[AudioWorklet strings]
  end
  PWA --> SIM
  PWA --> VOICE
  PWA --> HAND
  PWA --> AW
  API -->|share created| Q[[Queue: og-prerender]]
  Q --> OG
  API --> RLIM[Rate limiting binding]
```

Tressloom adds: an **`og-prerender` Queue** so the first share's card and loop poster are rendered before any crawler asks, a **rate limiting binding** on share, pairing and import endpoints, and a **`tress-assets` R2 bucket** for forms, strand buffers, loops and portraits by content hash. All strand simulation, speech, hand tracking and sound run on the device.

## 3. Service responsibilities

| Service | Responsibility |
| --- | --- |
| Workers static assets | Serve the built front end with hashed immutable files |
| `api` Worker | Auth, sync, shares, pairing entry, metrics intake, moderation |
| `og` Worker | Render share pages and 1200 by 630 OG images, with caching |
| D1 | Accounts (hashed ids), creation records, shares, reports |
| R2 | Large assets, bundles, rendered images, keyed by content hash |
| KV | Short-lived caches and feature flags |
| Durable Objects | One room per pairing code: signaling, hibernating WebSockets, expiry |
| Turnstile | Bot protection on share creation and pairing |
| Analytics Engine | Write-only telemetry data points |
| Web Analytics | Cookieless page performance |

## 4. Data model (D1)

| Table | Key columns | Indexes |
| --- | --- | --- |
| `users` | `id` (hash of the Google subject), `display_name`, `created_at` | primary key |
| `creations` | `id`, `user_id`, `module` (`groom`, `loop`, `portrait`, `salon`), `title`, `content_hash`, `schema_version`, `parent_id` (remix source), `updated_at`, `deleted_at` | `(user_id, updated_at)`, `content_hash` |
| `forms` | `id`, `user_id`, `kind` (`sample`, `word`, `glb`, `silhouette`), `mesh_hash`, `zone_map_hash`, `updated_at` | `(user_id, updated_at)` |
| `grooms` | `creation_id`, `form_id`, `guide_count`, `points_per_strand`, `strands_hash`, `history_hash`, `tuning_id` | `form_id` |
| `presets` | `id`, `user_id`, `kind` (`style`, `tuning`, `lock`), `name`, `content_hash`, `updated_at` | `(user_id, kind)` |
| `shares` | `id` (random, 64 bits or more), `creation_id`, `visibility`, `og_version`, `created_at`, `revoked_at` | `creation_id` |
| `reports` | `id`, `share_id`, `note`, `created_at` | `share_id` |

No email, no audio, no transcripts and no camera frames are ever stored.

## 5. Google sign-in

- Use Sign in with Google (Google Identity Services). Load its script only after the person presses Sign in.
- The browser sends the ID token to the `api` Worker. The Worker verifies the signature against Google's public keys, the audience (our client id), the issuer, the expiry and a per-request nonce.
- On success the Worker creates a session: an opaque id in an HttpOnly, Secure, SameSite=Lax cookie, stored in KV or D1, with a rolling expiry.
- Sign-in is required only where data is saved to the cloud or shared. Local creation never needs it.
- Store the minimum: a hash of the Google subject and a display name the person controls. Email only if they opt in.
- Sign out clears the session. "Delete my account" purges all data.

## 6. Pairing protocol

1. Desktop calls `POST /pair` (with a Turnstile token). The Worker creates a Durable Object room, returns a short code and a secret, and starts a timer of a few minutes.
2. The phone opens the pairing link or enters the code. It joins the room over a WebSocket.
3. The room allows exactly two peers and relays WebRTC offers, answers and ICE candidates.
4. Data flows over a WebRTC data channel. If peers cannot connect, the room relays messages (and TURN is available) with a small rate limit.
5. The room is destroyed on unpair, timeout or when either peer leaves.

Messages are small, versioned JSON: `{ v, type, t, payload }` with types such as `orientation`, `touch`, `button` and `ping`. Use WebSocket hibernation so an idle room costs nothing.

## 7. Request map

| Route | Worker | Purpose |
| --- | --- | --- |
| `GET /healthz` | api | Liveness and release id |
| `POST /auth/google` | api | Verify the ID token, set the session cookie |
| `POST /auth/logout` | api | End the session |
| `GET /sync`, `PUT /sync/{id}` | api | Pull and push records |
| `POST /share`, `DELETE /share/{id}` | api | Create and revoke shares |
| `GET /s/{id}` | og | Share page with OG tags |
| `GET /og/{id}.png` | og | The OG image |
| `POST /pair`, `GET /pair/{code}` | api | Pairing rooms |
| `POST /m` | api | Metrics beacon, returns 204 |

Tressloom routes:

| Route | Worker | Purpose |
| --- | --- | --- |
| `GET /forms/samples.json` | static assets | The sample forms list (Pebble, Bust, Moon, Shell, Word) with hashed mesh URLs |
| `PUT /assets/{hash}`, `GET /assets/{hash}` | api | Upload and fetch forms, strand buffers, loops and stills by content hash (signed in, size-limited) |
| `GET /s/{id}/recipe.json` | og | The read-only groom recipe used by Remix (unlisted shares only) |
| `POST /remix/{id}` | api | Copy a shared groom into the signed-in vault with credit |
| `GET /og/{id}.webm` | og | The loop for Strum and Portrait share pages |

Bundles are validated in the browser and never uploaded for parsing.

## 8. Security

- A strict Content Security Policy, no inline script except a hashed loader, HTTPS only with HSTS.
- Turnstile and rate limits on every unauthenticated write. Validate every body against a schema.
- Secrets live only in Workers secrets, never in the repository or the client.
- Escape every user string in HTML and in OG images. Treat imported bundles as untrusted data.
- Least-privilege bindings per Worker. The telemetry binding is write-only.

## 9. Environments and deployment

- Environments: preview (per pull request), staging, production, each with its own bindings.
- Deploy with Wrangler from CI, only from the main branch and only after the `gate` job in [testing.md](testing.md).
- Smoke tests run after each deploy. A failure rolls back to the previous version.
- Infrastructure is declared in `wrangler.jsonc` files in the app repo.
