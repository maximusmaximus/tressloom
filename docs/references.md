# References

Sources consulted while researching this spec. The standing sources below come from the Loomhouse pattern; add the sources for this spec's own technology under new headings. Each is linked once and grouped by topic. Where a source is a blog or community post it is marked as such in the title or used only as supporting evidence next to an official document.

## Inspired-by projects

- [vibegameengine/mesh-2-hair (repo)](https://github.com/vibegameengine/mesh-2-hair)
- [EschatiaLabs/localdive (repo)](https://github.com/EschatiaLabs/localdive)
- [current/matter (repo)](https://github.com/current/matter)

## Strand simulation and rendering

- [Fast Simulation of Inextensible Hair and Fur (VRIPHYS 2012, paper PDF)](https://matthias-research.github.io/pages/publications/FTLHairFur.pdf)
- [Hair simulation with Position Based Dynamics (blog, supporting)](https://karthikriyer.github.io/blog/2023/hair-sim/)
- [GPGPU with TSL compute nodes, storage buffers shared with rendering (tutorial, supporting)](https://masterallarts.com/learn/threejs-from-zero/s2-09-gpgpu-tsl-compute/)
- [Hair and fur rendering in Three.js: strand ribbons, instancing, Verlet (tutorial, supporting)](https://masterallarts.com/learn/threejs-from-zero/s4-07-hair-fur/)
- [threejs-hair-shader: TSL and GLSL anisotropic hair material (repo)](https://github.com/creategamecharacters/threejs-hair-shader)
- [WebHairSim: WebGPU strand ribbons with sphere colliders (repo)](https://github.com/SiTronXD/WebHairSim)

## Form import

- [GLTFLoader, Three.js docs](https://threejs.org/docs/pages/GLTFLoader)
- [Production 3D asset pipelines: GLB, Draco, meshopt and KTX2 (supporting)](https://greenlogicstudio.com/core-technologies/three-js/production-asset-pipelines-gltf-draco-meshopt-ktx2-basis)

## Voice on the device

- [SpeechRecognition.processLocally, MDN](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/processLocally)
- [Web Speech API, Draft Community Group Report](https://webaudio.github.io/web-speech-api/)
- [On-device speech recognition explainer](https://github.com/WebAudio/web-speech-api/blob/main/explainers/on-device-speech-recognition.md)
- [processLocally browser support, Can I use](https://caniuse.com/mdn-api_speechrecognition_processlocally)

## Hand tracking

- [Hand Landmarker, Google AI Edge](https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker)
- [MediaPipe Tasks CPU and GPU delegates, Google AI Edge](https://developers.google.com/edge/mediapipe/solutions/agents)
- [Hand Landmarker in a Web Worker, MediaPipe web samples](https://github.com/google-ai-edge/mediapipe-samples-web/blob/main/src/workers/hand-landmarker.worker.ts)

## Plucked-string synthesis

- [Karplus-Strong algorithm, Physical Audio Signal Processing, CCRMA](https://ccrma.stanford.edu/~jos/pasp/Karplus_Strong_Algorithm.html)
- [First-order all-pass interpolation for fractional delay, CCRMA](https://ccrma.stanford.edu/~jos/pasp/First_Order_Allpass_Interpolation.html)
- [Using AudioWorklet, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet)
- [Karplus-Strong in an AudioWorklet, interactive (supporting)](https://mmmt-tools.com/synth-karplus.html)

## Responsive UI, accessibility and design tokens

- [WCAG 2.2, W3C Recommendation](https://www.w3.org/TR/WCAG22/)
- [C39: prefers-reduced-motion to prevent motion, W3C WAI](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- [Design Tokens Community Group format](https://www.designtokens.org/)
- [Web permissions best practices, web.dev](https://web.dev/articles/permissions-best-practices)

## Sensors: orientation, camera, microphone

- [DeviceOrientationEvent.requestPermission(), MDN](https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/requestPermission_static)
- [Detecting device orientation, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Device_orientation_events/Detecting_device_orientation)
- [MediaDevices.getUserMedia(), MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- [MediaTrackConstraints.facingMode, MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaTrackConstraints/facingMode)

## Audio, canvas, WebGL and WebGPU (keep what this app uses)

- [Web Audio API best practices, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)
- [Autoplay and the audio context, Tone.js wiki](https://github.com/Tonejs/Tone.js/wiki/Autoplay)
- [WebGPURenderer, Three.js docs (WebGL 2 fallback)](https://threejs.org/docs/pages/WebGPURenderer.html)
- [WebGPU browser support, November 2026](https://threejsresources.com/webgpu/browser-support)

## Device pairing

- [Weblink signaling Worker on Durable Objects with WebSocket hibernation](https://github.com/99percentpeople/weblink-ws-worker/blob/main/README.md)
- [Zero-install P2P transfer: WebRTC signalling on Durable Objects](https://pinnadash.com/blog/p2p-file-transfer-webrtc/)
- [QR login with Cloudflare Durable Objects, BoxHero engineering](https://www.boxhero.io/engineering/qr-login-cloudflare-durable-objects)
- [Cloudflare Realtime TURN](https://developers.cloudflare.com/realtime/turn/)

## Cloudflare platform

- [Choosing a data or storage product, Cloudflare Workers docs](https://developers.cloudflare.com/workers/platform/storage-options/)
- [Validate the Turnstile token, Cloudflare docs](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Workers Analytics Engine, Cloudflare docs](https://developers.cloudflare.com/analytics/analytics-engine/)
- [Durable Objects WebSockets and hibernation, Cloudflare docs](https://developers.cloudflare.com/durable-objects/best-practices/websockets/)

## Dynamic OG images on Workers

- [How do you generate OG images on Cloudflare Workers? (static WASM imports for satori and resvg)](https://lablamb.com/blog/og-images-cloudflare-workers-wasm/)
- [workers-og](https://github.com/kvnang/workers-og)
- [cf-wasm, WebAssembly wrappers for Workers](https://github.com/fineshopdesign/cf-wasm)

## Google sign-in

- [Verify the Google ID token on your server side](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token)
- [Best practices for implementing Sign in with Google](https://developers.google.com/identity/siwg/best-practices)
- [Integration considerations for Sign in with Google](https://developers.google.com/identity/gsi/web/guides/integrate)

## Performance and telemetry

- [How the Core Web Vitals thresholds were defined, web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)
- [Interaction to Next Paint, web.dev](https://web.dev/articles/inp)
- [Largest Contentful Paint, web.dev](https://web.dev/articles/lcp)
- [Cloudflare Web Analytics, data origin and collection](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/)
- [Cloudflare's privacy-first Web Analytics, blog](https://blog.cloudflare.com/privacy-first-web-analytics/)
- [web-vitals library](https://github.com/GoogleChrome/web-vitals)

## Testing and CI

- [Playwright, continuous integration](https://playwright.dev/docs/ci)
- [Vitest browser mode](https://vitest.dev/guide/browser/)
- [Vitest 5 release notes (browser trace view)](https://main.vitest.dev/blog/vitest-5.html)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [axe-core accessibility engine](https://github.com/dequelabs/axe-core)

## GitHub Pages

- [actions/deploy-pages](https://github.com/actions/deploy-pages)
- [actions/upload-pages-artifact](https://github.com/actions/upload-pages-artifact)
- [Using custom workflows with GitHub Pages, GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Privacy, cookies and consent

- [ICO: storage and access technologies, what are the exceptions](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions)
- [Your Europe: how to use cookies on your website](https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_en.htm)
- [Global Privacy Control](https://globalprivacycontrol.org/)

## What the research changed in this spec

| Finding | Change |
| --- | --- |
| Satori and resvg need WebAssembly imported statically on Workers, and the layout engine also uses WebAssembly | OG pipeline specifies Workers-ready wrappers and a test that renders a PNG inside the Workers runtime |
| iOS requires a tap to grant motion permission | Sensor gate pattern: explain, ask on a tap, calibrate, fallback |
| Three.js WebGPURenderer falls back to WebGL 2 automatically | One scene, two backends, and a forced-fallback test |
| Durable Objects can hold hibernating WebSockets for signaling | Pairing room design that costs nothing when idle, with TURN and relay fallbacks |
| Analytics Engine bindings are write-only | Separate private reader for the dashboard |
| Cloudflare Web Analytics uses no client-side state for analytics | Telemetry is cookieless, so no consent is needed for it |
| Google says to verify ID tokens on the server | Worker verifies signature, audience, expiry and nonce |
| Vitest browser mode complements but does not replace end-to-end runners | Both layers are specified |
| Strictly necessary storage is exempt from consent in EU and UK guidance | Cookie table separates necessary items from asked-for preferences |

Findings from Tressloom's own research:

| Finding | Change |
| --- | --- |
| Follow-The-Leader keeps strands inextensible with a single pass per step, and the dynamic variant needs a velocity correction to avoid odd motion | Groom uses DFTL with the velocity correction, and R22 tests segment length on both backends |
| TSL compute writes storage buffers that the render pass reads directly, compiling to WGSL or GLSL | Simulation and ribbons share one buffer; the CPU Worker fallback is only for devices without compute |
| `processLocally = true` makes recognition stay on the device, with `available()` and `install()` for language packs, but support is Chromium-only so far | Ask requires on-device processing, checks availability first, and falls back to typing everywhere else (R23); no cloud recogniser |
| Hand Landmarker runs on WebGL GPU with a CPU fallback, and live video should use VIDEO mode with the latest frame | Hand comb runs in a Worker on the latest frame only, and loads the model after camera permission |
| A delay-node feedback loop cannot reach high pitches; Karplus-Strong needs a hand-written AudioWorklet loop, and rounding the delay detunes high notes | Strum uses one AudioWorklet with all-pass fractional delay, tested to 3 cents (R25) |
| GLTFLoader bundles no decoders, and meshopt's decoder is small and fast | Ground registers meshopt and KTX2 decoders and ships sample forms as meshopt `.glb` |
| Reviewed strand projects target photoreal grooms and engine export | Non-goals exclude photoreal hair and Alembic in 0.1; exports are open and simple (R26) |
