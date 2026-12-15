# Animated logo and loading screens

## 1. Requirement

Every product built from this spec ships a **full, simple animated logo** used on its loading screens, with high-quality special effects, a reduced-motion version and no impact on load time.

## 2. Tressloom logo concept

**The shape** is a soft dome, like the top of a pebble, in Lantern ink with a Copper rim. **The gesture** is a single comb pass: three strands sweep out of the dome and curve to the right in Copper, Gold and Rose, settling with a small spring. **The wordmark** "Tressloom" sits under it in Fraunces in `color.text`; **the waiting loop** is the three strands swaying as if in a slow breeze; **the reduced-motion frame** is the strands at rest in their combed curve. At 24 px only the dome and the three curves remain and still read as the mark.

## 3. Timeline (loop-safe, 2.4 s main sequence)

| Time | Beat | Detail |
| --- | --- | --- |
| 0 ms | First paint | Static background with the mark's glow already visible, so the screen is never empty |
| 0 to 400 ms | Appear | The main shape scales from 0.6 to 1 and eases out. Glow fades in |
| 300 to 1300 ms | Gesture | The signature stroke is drawn with a stroke-dash animation, with a gentle overshoot and settle |
| 1100 to 1900 ms | Resolve | The stroke resolves into the secondary shapes, each staggered by about 80 ms |
| 1700 to 2400 ms | Wordmark | The letters fade and slide up by 6 px, staggered by 40 ms, with a thin light sweep across them |
| 2400 ms onward | Waiting loop | The main shape breathes (scale 1 to 1.03) and the light sweep repeats every 2.4 s. A fine progress line fills from real loading progress |
| Ready | Exit | Within 300 ms the wordmark fades and the app crossfades in. The logo shows for at least 600 ms to avoid a flash and never longer than needed |

If the app is ready before the sequence ends, it jumps to its exit smoothly rather than cutting.

Tressloom beats: **Appear** is the dome rising from 0.6 to 1. **Gesture** draws the three strands with stroke-dash in turn, 80 ms apart, each overshooting and springing back like a released strand. **Resolve** brushes a faint shimmer down each strand from root to tip. **Wordmark** fades up under the dome. **Waiting loop** sways the strand tips by 2 degrees with a phase offset, and the progress line is a fourth, thin strand that grows from the dome as loading completes. **Exit** combs all strands flat to the right as the app crossfades in.

## 4. Special effects

Layered, each optional by quality tier, all cheap.

| Effect | How it is made | Tier |
| --- | --- | --- |
| Soft glow and bloom | CSS radial gradients and a blurred duplicate with blend mode screen | All |
| Stroke shimmer | A moving gradient along the stroke using a mask | All |
| Light sweep over the wordmark | A skewed linear gradient translating with a transform | All |
| Film grain | A tiny tiled noise texture at about 4 percent opacity | Balanced, High |
| Light rays or halo | A few blurred wedges rotating slowly, transforms only | High |
| Depth and parallax | Two layers moving 2 and 4 px with device tilt on phones | High, only with permission |
| Shader glow (progressive) | After the shell is ready and only on longer loads, a small WebGL or WebGPU canvas adds particles and shimmer, replacing the CSS glow with no visible jump | High |
| Sound | None by default. An optional soft chime on exit when sound is on | Opt-in |

Tressloom uses soft glow and bloom, stroke shimmer, the light sweep, film grain on Balanced and High, and the shader glow on long loads, where a few hundred real strands from the strand material fan out behind the mark. No light rays. **Signature effect: "Comb shimmer"**, an anisotropic highlight band that slides along the three strands like light catching combed hair. It is a moving gradient on the strand paths, so it costs nothing in script.

## 5. Technology

- **Inline SVG plus CSS** in the HTML head so it paints before any script. Animate only compositor-friendly properties (transform and opacity) plus stroke-dash on one path. No layout work.
- Size 3 KB or less, inline, no external requests.
- A tiny script (under 1 KB) reads real progress (service worker install, chunk loads) and sets a CSS variable that drives the progress line.
- Any shader layer loads lazily and is cancelled when the app is ready.
- The logo is a `Loader` component that takes a module name, so each module shows the same logo with its own accent colour and a small badge.
- Source art is one SVG with named groups. Raster logos (favicon, app icons, OG badge) are generated from it at build time.

## 6. Reduced motion and accessibility

- With `prefers-reduced-motion: reduce` the logo shows its **final composed frame** statically and the progress line changes without motion. If loading takes longer than two seconds, the glow gently fades in and out at low contrast (opacity only).
- The loader has `role="status"` and an accessible label such as "Loading Tressloom" updated to "Ready". It does not trap focus.
- No flashing. Wordmark contrast is at least 4.5 to 1.
- If scripts fail to load, the static first frame and a visible message with a reload link remain.

## 7. Variants

| Use | Variant |
| --- | --- |
| App launch | Full sequence, 2.4 s |
| Module switch | Short: glow plus progress line, 600 ms |
| Heavy scene load | Full sequence, then the logo's main shape hands off to the scene |
| Share page | Mini mark only, no animation delay |
| Favicon and app icon | Main shape plus gesture, static |
| OG badge | Wordmark with a small underline |

## 8. Rule for every product built from this spec

Each product (and each module that loads separately) ships its own simple animated logo that follows this grammar, and links a screenshot or short clip of it from its README, which is linked from its row in [BUILT.md](../BUILT.md). Tests check that the loader exists, has a reduced-motion variant, and is under budget. See [testing.md](testing.md).
