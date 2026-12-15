# Terms and privacy

> This is the plain-language text the app must publish at `/privacy` and `/terms`, linked from every footer and from the first-run notice. Fill the bracketed operator details at launch. This is a specification, not legal advice: have it reviewed for the regions you launch in.

**Operator:** [operator name and contact page to be filled at launch]
**Effective date:** [launch date]
**Short version:** you can use Tressloom without an account. Your creations stay on your device until you choose to sync or share. We measure speed without cookies and without following you. We never sell data and never show ads.

## 1. What is used, and what is collected

Keep this table true. A test compares it with what the app really does. Add a row for anything this app adds.

| Data | Used for | Collected by us? | Where it lives | How long |
| --- | --- | --- | --- | --- |
| Your creations | Making and showing them | **No**, unless you sync or share | Your device (IndexedDB and OPFS) | Until you delete it or clear site data |
| Camera frames | Capture, face follow, scan | **No.** Processed on the device, not uploaded or saved unless you save a capture | Memory only | Not kept |
| Microphone audio | Voice input | **No.** Analysed live on the device, not recorded unless you record | Memory only | Not kept |
| Motion and orientation data | Tilt controls | **No.** Used live; only derived numbers go to a paired device | Memory only | Not kept |
| Pairing code and messages | Connect your phone to your screen | Brief relay only: code, signaling and, if peer-to-peer fails, controller messages | Edge memory, not stored on disk | Up to 30 minutes, then destroyed |
| Google account basics | Sign-in and sync | **Yes, if you sign in**: a hash of your Google account id and a display name you control. Email only if you opt in | D1 | Until you delete your account |
| Synced creations | Sync across your devices | **Yes, if you sync** | D1 and R2 | Until you delete them or your account |
| Shared cards and their OG images | Share links | **Yes, if you share** | D1 and R2, plus edge cache | Until you unshare, then purged |
| Performance and usage counts | Keep the app fast and find problems | **Yes, aggregated and anonymous**: load timings, Web Vitals, feature use counts, error counts, coarse device class and country | Analytics Engine, Web Analytics | At most 90 days |
| Network address | Delivering the service, rate limits, abuse prevention | Processed transiently by Cloudflare; not stored by us in your account | Edge | Per Cloudflare policy |
| Reports | Moderation | Only what the reporter types | D1 | 1 year |

**What we do not collect:** your location, contacts, files outside what you pick, advertising identifiers, fingerprints, or a cross-site history. We do not use your creations to train models.

Tressloom adds:

| Data | Used for | Collected by us? | Where it lives | How long |
| --- | --- | --- | --- | --- |
| Imported 3D models and snapped silhouettes | Forms to grow strands on | **No**, unless you sync or share a groom that uses them | Your device (OPFS) | Until you delete them |
| Voice commands | Ask | **No.** Recognised on your device only (on-device processing is required); the audio and the words are discarded, and only the resulting step (for example "Comb, left zone, up") is kept in your comb history | Memory, then the step in your history | Audio and words not kept |
| Camera frames for hand comb | Fingertip as the comb | **No.** Processed on the device; only the fingertip position is used | Memory only | Not kept |
| Breath level for wind | Strum wind | **No.** Only a level number is used; no audio is kept | Memory only | Not kept |
| Strum loops | Replay and share | **No**, unless you sync or share | Your device (OPFS) | Until you delete them |

**Optional features that send data to a provider:** none. Tressloom never uses a cloud speech service: if the browser cannot recognise speech on the device, Ask offers typing instead. The hand-tracking model is downloaded once from our own origin and cached; no frames are sent anywhere.

## 2. Cookies and similar storage

Use cookies where they help the person: stay signed in, remember preferences, connect a phone. Use as few as possible. Strictly necessary items work without consent. Items that make the app nicer ask first. **No advertising cookies and no cross-site tracking.** Prefix names with the app's short name; the examples use `app_`.

| Name | Type | Purpose and how it helps you | Lifetime | Consent |
| --- | --- | --- | --- | --- |
| `app_consent` | First-party cookie | Remembers your cookie choices so we do not ask every visit | 12 months | Not needed (it stores your choice) |
| `app_session` | First-party cookie, HttpOnly, Secure, SameSite Lax | Keeps you signed in after Google sign-in | Up to 30 days, renewed while you use the app | Not needed (strictly necessary once you sign in) |
| `app_pair` | First-party cookie, HttpOnly, Secure, SameSite Strict | Holds a one-time pairing secret so your phone and screen can connect | 30 minutes | Not needed (you asked to pair) |
| `app_prefs` | First-party cookie | Remembers theme, motion setting, sound volume and last module so the app opens the way you left it | 6 months | **Asked.** If you decline, preferences last only for the visit |
| IndexedDB, OPFS, Cache Storage, service worker | Browser storage | Keeps your creations and the app available offline and makes repeat loads fast | Until you clear it | Not needed (you asked to save locally); visible and deletable in the Vault |

Third-party services, loaded only when needed:

| Service | When it loads | What it may set | Our control |
| --- | --- | --- | --- |
| Google Identity Services | Only after you tap Sign in | Its own cookies under Google's policy | Not loaded until you ask |
| Cloudflare Turnstile | Only when a protected action runs (create a share, start pairing) | Its own storage under Cloudflare's policy | Not loaded for ordinary browsing |
| Cloudflare Web Analytics | On pages, if you have not opted out | **No cookies or local storage for analytics**, per Cloudflare | Respect Do Not Track and Global Privacy Control; provide an in-app opt-out |

The app has a **Privacy** panel in settings that lists every item above, shows what is currently stored, lets you change choices and clears everything. A test checks that the cookies set in a clean browser match this table.

## 3. Your choices and rights

- Use the app with no account and no sync.
- Turn sensors on and off at any time and revoke permissions in your browser.
- Export everything, delete your cloud data and delete your account from the Vault.
- Unshare any link. Unshared links stop working and cached images are purged.
- Ask for access, correction or deletion at the contact page above. Where law gives you more rights (for example in the EU, UK or California) we honour them.
- Global Privacy Control is honoured as an opt-out signal.

## 4. Security

Data in transit uses HTTPS. Sessions use HttpOnly cookies. Cloud data is stored on Cloudflare. Share ids are random. We keep a security contact page and a responsible-disclosure note.

## 5. Children

The service is not directed at children under 13 (or the age in your region). Do not sign in if you are under that age.

## 6. Terms of use

- You own what you make. You give the service the right to store and show it only as needed to run the features you use, such as sync and share links.
- Do not upload anything unlawful or that you have no right to share. We may remove reported shares.
- The service is provided as is, without warranty, and may change.
- Open-source components keep their own licences.

## 7. Changes

We will date every change, show a notice for material changes and keep past versions available.
