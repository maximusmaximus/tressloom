# Product

## 1. Concept

Tressloom is a strand-art studio in the browser. You grow thousands of glowing strands on any form, then comb, cut and curl them by hand, by voice or with your phone, and they move with real physics. Every strand is a string too, so a groom sings when you comb it, and you can share it as a portrait, a loop or a remixable recipe.

**Promise:** Comb glowing strands onto any shape by hand, voice or a paired phone, and hear them sing as they move.

**Main journey:** pick a form → paint zones → grow strands → comb and curl → hear it in Strum → light it in Portrait → share a link.

## 2. Who it is for

| Persona | Goal | Main device |
| --- | --- | --- |
| The character artist | Block out a stylised hairstyle or creature fur fast, and keep it as a reusable style | Desktop with a paired phone as a comb |
| The sound tinkerer | Build a strange strand instrument, tune it and record a loop to post | Tablet or phone with headphones |
| The workshop lead | Run a hands-on art session where people groom by voice or phone with no accounts | Desktop on a projector, phones paired |

## 3. Modules

Every module is a self-contained view with its own "i" button in the top-right corner, a Share button, and a short loading logo. List each module as below.

### Ground: pick a form and paint where strands grow

| Item | Detail |
| --- | --- |
| Purpose | Give the strands somewhere to live and a direction to flow |
| Inputs | A sample form (Pebble, Bust, Moon, Shell, Word), a typed word turned into a rounded 3D letter form, an imported `.glb`, or a snapped silhouette inflated into a soft relief |
| Outputs | A form with up to five painted growth zones (each with a name and colour), root density, and root-flow markers that set the combing direction |
| Sensors and fallbacks | Camera to snap a silhouette, fallback file upload or the sample forms. Painting uses pointer pressure if present, fallback a size slider |
| Saved as | A form record plus the mesh in OPFS by content hash, and a zone map |
| Shared as (OG image shows) | Not shared on its own; it is part of every groom card |
| Best device | Any. Mirror painting (symmetric) is easiest on desktop or tablet |

### Groom: sculpt strands with brushes and physics

| Item | Detail |
| --- | --- |
| Purpose | The heart of the app: grow strands from the zones and sculpt them |
| Inputs | Brushes Comb, Cut, Curl, Puff, Pinch, Grow, Smooth; strand length, stiffness, clumping and colour from root to tip; physics on or off |
| Outputs | A groom: guide strands and render-strand settings, with a full brush history |
| Sensors and fallbacks | Gyro tilts gravity so strands swing (fallback: a gravity dial and arrow keys). Touch pressure sets brush strength (fallback: strength slider). Camera hand comb uses the index fingertip as the brush (fallback: pointer). A paired phone sweeps as a comb (fallback: pointer) |
| Saved as | Groom record and guide-strand buffers in OPFS, plus the comb history |
| Shared as (OG image shows) | The groom lit in its palette, the zone colours as a strip, title, module badge and wordmark |
| Best device | Desktop with a paired phone; works fully on phone and tablet |

### Ask: say what you want, see it first

| Item | Detail |
| --- | --- |
| Purpose | Groom by speaking or typing plain commands, hands free |
| Inputs | Short commands such as "comb the left side up", "make the beard shorter", "curl the tips more", "undo", "show me the cut brush" |
| Outputs | A preview ring and arrow on the target zone, then the brush action, or lettered choice cards (A, B, C) when unsure |
| Sensors and fallbacks | Microphone with on-device recognition only. If on-device recognition is unavailable or declined, a command field appears with the same grammar and suggestions |
| Saved as | The resolved actions in the comb history ("Comb, left zone, up, 30 percent"), never the audio and never the transcript |
| Shared as (OG image shows) | Ask creates nothing of its own; its edits are shared with the groom |
| Best device | Desktop or tablet, with a headset microphone |

### Strum: the groom is an instrument

| Item | Detail |
| --- | --- |
| Purpose | Turn the groom into sound so combing becomes playing |
| Inputs | A scale and root note per zone, string brightness and ring time, wind amount |
| Outputs | Live plucked-string sound as strands are combed or blown, and a recorded loop of up to 30 seconds with the motion that made it |
| Sensors and fallbacks | Microphone breath level blows wind through the strands (fallback: a wind slider or holding the W key). Gyro tilt sways and re-plucks (fallback: a sway button) |
| Saved as | A tuning (reusable) and a loop: the brush and wind events plus a rendered audio file in OPFS |
| Shared as (OG image shows) | The groom with a waveform ribbon and the tuning name; the share page plays the loop |
| Best device | Any, with headphones |

### Portrait: light, frame and share

| Item | Detail |
| --- | --- |
| Purpose | Turn a groom into a finished picture or loop |
| Inputs | Light presets (Studio, Dusk, Neon, Moonlit), background, camera angle, still or six-second loop |
| Outputs | PNG still, WebM loop, and the share card |
| Sensors and fallbacks | Gyro orbits the key light (fallback: drag a light puck) |
| Saved as | A portrait record that points at the groom version it shows |
| Shared as (OG image shows) | The portrait itself, title, light name, module badge and wordmark |
| Best device | Any |

### Vault: keep, reuse and sync

| Item | Detail |
| --- | --- |
| Purpose | Find, reuse and move everything |
| Inputs | Forms, grooms, locks, styles, tunings, loops and portraits; bundles dropped or pasted in |
| Outputs | Salons (shelves), `.tress` bundles, curve exports, sync state |
| Sensors and fallbacks | None. Scan to receive uses the pairing channel, fallback a bundle file |
| Saved as | IndexedDB records and OPFS assets; D1 and R2 after sign-in |
| Shared as (OG image shows) | A salon can be shared as a contact sheet card of its covers |
| Best device | Any |

## 4. Primary journey

1. The loading logo combs three strands into place; home shows "Start a groom" and a sample gallery.
2. The person taps **Pebble** in Ground. A "Meadow" starter zone covers it; they paint a second zone with the mirror brush.
3. In Groom they press **Grow**, then drag the Comb across. Strands follow and spring back. They tilt the phone (one tap to allow motion) and the strands swing.
4. They say "curl the tips more" (or type it). A ring shows the tips; Tressloom curls them and lists the step in the comb history.
5. In Strum they pick the "Pentatonic glow" tuning and comb again: the strands pluck notes. They record a ten-second loop.
6. In Portrait they choose **Dusk**, frame a loop and press Share. Signed out, they can download the card or sign in with Google to get a link. Signed in, they copy an unlisted link whose card shows the groom.

## Inspired by

Tressloom borrows ideas, not code. No source from these projects is copied, and each licence is respected. Where a project's licence is unusual or unclear, build clean-room from public descriptions.

Source: Top Product Research daily list of top new GitHub repos, 2026-12-15.

| Repo | One word | Licence at time of writing | What inspired us | What Tressloom does differently |
| --- | --- | --- | --- | --- |
| [vibegameengine/mesh-2-hair](https://github.com/vibegameengine/mesh-2-hair) | Strands | MIT | Strand curves grown from painted zones and root-flow markers, sculpt brushes (comb, cut, puff, pinch, grow, smooth) and live inextensible strand physics on WebGPU | Stylised strand art on any form, not production grooms of human busts; no chroma-key extraction or Alembic export; strands are also musical strings |
| [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive) | Voice | Apache-2.0 | Speaking to the screen with speech that stays on the device, a "show me" pointer ring before acting, and asking when confidence is low | Controls only the canvas, never the computer; uses the browser's on-device recognition and a small grammar instead of desktop models |
| [current/matter](https://github.com/current/matter) | Remote | MIT | Pairing a phone or browser with a link so it becomes a companion surface, and putting questions that need you first as lettered answer cards | The phone is a physical comb and sensor, not a chat client; pairing is one-to-one, short-lived and peer-to-peer |

Also reviewed and not used: [saadkamal/opensky](https://github.com/saadkamal/opensky), a voice or text desktop-control agent (MIT), skipped because it is not an art, music or design project and its voice idea is covered by localdive; [icodehq/opensky](https://github.com/icodehq/opensky), an early computer-use runtime (Apache-2.0), skipped because it is not an art, music or design project.

## Why these projects

Grooming strands is a hands-on, physical craft, and the best tools for it feel like a comb in the hand. mesh-2-hair gives the craft itself: zones, roots, brushes and physics. On its own it is a mouse-and-keyboard tool. localdive adds a second hand: you can keep both hands on the work and say what you want, and its "show first, ask when unsure" habit makes voice safe on a canvas where one wrong comb ruins a groom. matter adds the physical comb: a paired phone, held and swept like a brush, with questions surfaced as quick lettered cards on whichever screen is nearest. Making each strand a plucked string ties it together, so the physical gesture is heard as well as seen.

## 5. Success measures

| Measure | Target |
| --- | --- |
| Time from landing to a first combed groom | Under 60 seconds at p50 |
| Sessions that reach Share or export | 25 percent or more |
| People who pair a phone when offered on desktop | 15 percent or more, with 90 percent pairing success |
| Ask commands resolved without a correction | 80 percent or more |
| Logo to interactive | 2.5 s or less on a mid-range phone at p75 |
