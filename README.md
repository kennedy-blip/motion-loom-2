# Motion Loom — Keyframe Animation Studio

Vue 3.5 + pure ES2024 JavaScript. No TypeScript is installed or required.

## Local development
```sh
npm install
npm run dev
``

## Production build
```sh
npm run build
``

## Vercel
Import this repository with the Vite preset, build command `npm run build`, output directory `dist`. No environment variables are required.

## Implemented foundation
- Animated Canvas 2D vector stage with pointer-based object movement.
- Transform keyframes, scrubbing, playback, dope sheet and object inspector.
- Newton–Raphson cubic Bézier inversion, closed-form spring evaluation and CSS linear() simplification.
- Analytic two-bone IK and cyclic contour alignment mirrors.
- IndexedDB project persistence, service-worker shell caching and four theme presets.
- Project JSON, transform-only Lottie JSON and CSS easing export.

## Staged capabilities
This first foundation does not claim the entire Day 46 specification is complete. Full path morph editing, shape-faithful Lottie output, microphone FFT baking, WebM/sprite exports, Rust/Go parity tests, native gyro/haptics and signed APK delivery require subsequent phases. The UI labels those limits rather than pretending they are complete.
