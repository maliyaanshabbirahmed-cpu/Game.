# Aurelia Valley — Cycling Explorer

A browser-based 3D cycling prototype using Three.js and Vite.

## Run locally
1. Install Node.js (20.19+ or 22.12+).
2. Extract this ZIP and open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost URL printed by Vite (usually http://localhost:5173).

## Controls
- W / Up: pedal forward
- S / Down: slow down
- A / Left and D / Right: steer
- Space: brake
- C: cycle camera
- Escape: pause / resume
- Touch: on-screen steering and brake controls

## Production build
Run `npm run build`; deploy the generated `dist` folder to a static host.

## Scope
This is a playable prototype with procedural terrain, a winding trail, trees, mountain silhouettes, a simple bicycle/rider, camera modes, ride HUD, pause and fullscreen. It is not photorealistic yet. Higher fidelity requires optimized licensed GLB/GLTF assets, detailed terrain materials, collision/physics, audio and device performance testing.
