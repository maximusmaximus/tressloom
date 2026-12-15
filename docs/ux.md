# UI and UX

## 1. Goals

- One calm, fast interface that feels native on a phone, a tablet and a desktop.
- A first creation within a minute, with no account.
- Plain words. Anything that needs more than three words to explain is explained behind an "i".

## 2. Viewports and layout

Design mobile first, then enhance. Use container queries for components and media queries only for page layout.

| Class | Width | Layout |
| --- | --- | --- |
| Phone | 320 to 599 px | One column, bottom navigation inside the thumb zone, sheets instead of side panels |
| Tablet | 600 to 1023 px | Two panes (canvas and tools), navigation rail, both orientations supported |
| Desktop | 1024 to 1439 px | Three regions (navigation, canvas, inspector), keyboard shortcuts, hover states |
| Large | 1440 px and up | Same as desktop with a maximum content width; extra space goes to the canvas |

Rules for every viewport:

- Use dynamic viewport units (`dvh`), safe-area insets and no fixed pixel heights for full-screen views.
- Touch targets are at least 44 by 44 CSS pixels. WCAG 2.2 requires 24 minimum.
- Nothing important is reachable only by hover, drag or a long press. Offer a button or keyboard path.
- Support portrait and landscape, light and dark, high contrast and forced colours.
- Never trap scroll. One scroll region per view.

## 3. Design system

### Tokens

Define colour, type scale, spacing, radius, elevation, motion and z-index as CSS custom properties from one token file (Design Tokens format). Components read tokens only, never raw values.

**Ramp: "Lantern".** Warm ink backgrounds with strands as the light source. Dark is the default; light mode inverts the neutrals and keeps the accents at AA contrast.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `color.bg` | `#14111A` (ink) | `#F6F1E9` (bone) | Page and canvas background |
| `color.surface` | `#1F1B27` | `#FFFFFF` | Panels and sheets |
| `color.text` | `#F3EEE6` | `#1A1620` | Body text |
| `color.muted` | `#A79FB3` | `#5C5566` | Secondary text |
| `color.focus` | `#FFD37A` | `#8A5A00` | Focus rings |

| Module | Accent | Hex |
| --- | --- | --- |
| Ground | Moss | `#7FA36A` |
| Groom | Copper | `#D4824A` |
| Ask | Violet | `#9A82F5` |
| Strum | Gold | `#E8BE4F` |
| Portrait | Rose | `#E06F86` |
| Vault | Slate | `#7E9AAD` |

**Type:** display **Fraunces** (variable, soft optical axis) for titles and the wordmark; body **Inter** (variable) for everything else; both under the SIL Open Font Licence, subset and self-hosted. Scale 14, 16, 20, 25, 31, 39 px with a 1.5 line height for body.

### Components

Build on accessible headless primitives: button, dialog, popover, tabs, menu, tooltip, toast, slider, switch. Add the app's own: `InfoButton`, `ModuleHeader`, `ShareSheet`, `Loader`, `PairingPanel`, `Vault tray`.

### Accessibility

- WCAG 2.2 AA. Visible focus, logical order, labels for every control, text contrast at least 4.5 to 1.
- Respect `prefers-reduced-motion`, `prefers-contrast` and `prefers-color-scheme`.
- Every canvas has a text alternative and keyboard controls for its main actions.
- axe checks run in CI on every main view.

## 4. The "i" info rule

Two parts, both mandatory.

1. **Any item that needs more than three words to describe its function** gets an "i" button next to it, instead of a long label. The label stays at three words or fewer. Examples: a toggle, a menu item, a slider.
2. **Every module has an "i" in the top-right corner of its header.** It opens a short panel: what this module does, how to use it, which sensors it uses and why, what it saves, and what its Share button shares.

Behaviour:

- The "i" is a real button with an accessible name ("About" plus the item), at least 44 px, in the same place in every module.
- It opens a popover on desktop and a bottom sheet on phones. Escape closes it and returns focus to the button. Tapping outside closes it.
- Content is two to four short lines, with an optional "Learn more" link. No jargon.
- Content lives in one **info registry** (a typed file keyed by id) so it can be linted, translated and tested.

### Registry shape

```ts
type InfoEntry = {
  id: string;          // "module.one" or "control.mirror-pose"
  title: string;       // three words or fewer
  body: string;        // two to four short lines
  learnMoreHref?: string;
};
```

### Starter set of "i" entries

| Id | Title | Body (draft) |
| --- | --- | --- |
| `module.ground` | About Ground | Pick or import a form and paint where strands grow. Arrows set the flow. Saves the form and its zones. Shared as part of a groom |
| `module.groom` | About Groom | Grow strands and sculpt them with brushes. Tilt or pair a phone to swing them. Saves the groom and its history. Share sends a groom card |
| `module.ask` | About Ask | Say or type what to change. A ring shows the target first. Speech stays on this device. Only the steps are saved |
| `module.strum` | About Strum | Each strand is a string. Comb to pluck, breathe to blow wind. Saves tunings and loops. Share sends the loop |
| `module.portrait` | About Portrait | Light and frame your groom as a still or loop. Share sends the portrait card |
| `module.vault` | About Vault | Everything you made. Keep, reuse, export, import, and sync after sign-in |
| `control.mirror` | Mirror | Paints and combs both sides at once, across the form's centre line |
| `control.root-flow` | Flow arrows | Set the direction strands grow before you comb |
| `control.clumping` | Clumping | How much neighbouring strands gather into locks |
| `control.physics` | Physics | Strands hang, swing and spring back. Turn off to sculpt still strands |
| `control.quality` | Quality | Low, Balanced or High strand count, chosen from how fast this device draws |
| `control.hand-comb` | Hand comb | Uses the camera to follow your fingertip as the comb. Video stays on this device |
| `control.on-device-speech` | Voice | Uses this browser's on-device speech. If it is not available, type instead |
| `control.confidence` | Ask first | How sure Ask must be before acting. Below it, Ask shows choices |
| `control.breath-wind` | Breath wind | Blowing near the microphone blows wind through the strands. Only the level is used |
| `control.tuning` | Tuning | The scale each zone's strands play when plucked |
| `control.lock` | Keep lock | Saves the selected strands as a lock you can place on any form |

## 5. Navigation and structure

- One top-level navigation listing the modules, a persistent Vault entry and Settings.
- Each module header: back or menu on the left, title, Share, then the "i" in the top-right corner.
- Deep links for every module and every shared creation. The browser back button always works.
- First run: a single, skippable welcome that shows the loading logo's final frame and one sentence.

Navigation order, following the making flow: **Ground, Groom, Ask, Strum, Portrait**, then **Vault** and **Settings**. On phones Ask is a microphone button in the Groom header as well as its own view. Groom is the default view once a form exists.

### Ask: show, then act

1. A command is parsed into an intent: brush, zone, direction, amount (for example Comb, left zone, up, 30 percent).
2. The canvas draws the target (a ring on the zone and an arrow for the direction) for at least 600 ms. Saying or pressing "stop" cancels.
3. At or above the confidence threshold (default 0.8), the action runs and is added to the comb history with an Undo chip.
4. Below the threshold, Ask shows up to three lettered cards (A, B, C) with the likely meanings. Saying the letter or tapping a card runs it; "none" cancels.
5. Destructive commands (Cut more than 30 percent, clear zone) always ask, whatever the confidence.

## 6. Sensors and fallbacks

Sensors are a bonus. Ask only when the person starts a feature that needs one, explain why in one line, and keep working if they say no.

| Sensor | Web API | Use it for | Rules | Fallback |
| --- | --- | --- | --- | --- |
| Gyro and tilt | `DeviceOrientationEvent` and `DeviceMotionEvent` | Steering, parallax, tilt-to-look | HTTPS only. iOS needs `requestPermission()` from a tap. Smooth with a low-pass filter and a dead zone, calibrate to the current pose | Touch drag, on-screen joystick, arrow keys |
| Camera | `getUserMedia` video, `facingMode` | Capture, face follow, scan | From a tap. Process on the device. Stop tracks when the view closes. Show a clear "camera on" indicator | File upload, drawing, sample images |
| Microphone | `getUserMedia` audio, Web Audio | Voice as input, level meters | From a tap. Analyse live, never record unless the person presses record | Sliders, keyboard, sample loops |
| Touch and pointer | Pointer Events | Drawing, gestures | Pressure and tilt if present | Mouse and keyboard |
| Haptics | `navigator.vibrate` (where supported) | Light feedback | Optional, off in reduced-motion mode | Visual feedback |

| Module | Sensor | Use | Exact fallback |
| --- | --- | --- | --- |
| Ground | Camera | Snap a silhouette to inflate into a form | Upload an image, a `.glb`, or pick a sample form |
| Ground | Pointer pressure | Zone brush size | Size slider and `[` `]` keys |
| Groom | Gyro and tilt | Gravity direction and sway | Gravity dial, arrow keys |
| Groom | Pointer pressure | Brush strength | Strength slider and number keys 1 to 9 |
| Groom | Camera (hand comb) | Index fingertip as the comb | Mouse, touch or pen |
| Groom | Haptics | A light tick when a brush catches strands | Brief highlight on the brush ring |
| Ask | Microphone (on-device speech) | Commands | Command field with suggestions; keyboard shortcut `/` |
| Strum | Microphone (level only) | Breath wind | Wind slider, hold `W` |
| Strum | Gyro | Sway re-plucks strands | Sway button |
| Portrait | Gyro | Orbit the key light | Drag the light puck |
| Vault | None | | |

Sensor gate pattern: explain, ask on a tap, calibrate, then fall back gracefully. Telemetry records only whether permission was granted, never sensor values.

## 7. Device pairing

Where a larger screen is the better place to make or view something, the phone can **pair** and act as controller and sensor.

### Flow

1. On the desktop, the person presses "Pair a phone". A short code and a QR code appear, valid for a few minutes.
2. On the phone, they scan the QR or type the code. The phone shows what it will share (for example tilt and touch) and asks to start the sensors.
3. The two connect, peer-to-peer where possible and through a relay where not. A status chip shows "Connected" on both.
4. The phone's sensors drive the desktop view. Either side can end the pairing at any time.

### Rules

- Pairing is optional and only offered in modules where desktop is preferred.
- One desktop and one phone per room. A third device is rejected.
- Codes expire, work once and are rate limited.
- Only derived numbers go to the paired device, for example angles, never raw camera or audio.
- The protocol is in [architecture.md](architecture.md#6-pairing-protocol).

| Module | What the phone does | Messages sent |
| --- | --- | --- |
| Groom | Becomes the comb: the phone's orientation aims the brush, a thumb drag on its screen strokes it, pressure or drag speed sets strength. Brush buttons on the phone switch Comb, Cut, Curl, Puff | `orientation`, `touch`, `button` |
| Ask | Push-to-talk on the phone; recognition runs on the phone and only the resolved intent is sent. Lettered cards also show on the phone | `intent`, `choice` |
| Strum | Tilt sways the strands; tapping the phone plucks the nearest zone | `orientation`, `button` |
| Portrait | Tilt orbits the key light | `orientation` |

Ground and Vault do not offer pairing. Vault uses the same channel only for Scan to receive.

## 8. Motion and effects

Use motion to explain, not decorate. Animate only `transform` and `opacity` where possible. Every effect has a reduced-motion version. Provide a quality setting (Low, Balanced, High) that is chosen from device capability and measured frame time.

## 9. Internationalisation

Externalise every string, including the info registry. Use `Intl` for numbers and dates. Support right-to-left layout with logical CSS properties. Start with English and keep the string files ready for more.
