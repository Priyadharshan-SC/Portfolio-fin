# Priyadharshan | CRT hero assets

Open Preview.png for the composition. Hero.glb includes all five models in place. Use either that scene or the five individual GLBs. No external textures required.

## Antigravity integration brief

Build a responsive portfolio hero around Hero.glb. Use a transparent Three.js canvas and GLTFLoader. Place accessible HTML headings and a work link above the artwork. Use a blue gradient behind the canvas. Use Preview.png as the static fallback.

- Y up, front +Z. Start with an orthographic camera at (0,0,12) looking at the origin. Frame 11.1 units wide by 6.42 high, expanding to fit the canvas aspect ratio. Add hemisphere fill and a directional key from upper left. Use sRGB output.
- Top-level names are Monitor, Console, Watch, Player and Tape. On narrow screens hide Watch, Player and Tape and frame the center stack at 5 units wide. Preserve the original transforms when animating.
- Screen has UVs. To use a supplied portrait, hide Pixel and assign a white MeshBasicMaterial with an sRGB TextureLoader image, flipY true, cropped to 3.28 by 2.24. Keep the smile until a portrait is available.
- Move Drawer1 through Drawer4 and the matching Lamp1 through Lamp4 together along local Z by 0.12 units. Wire to keyboard-accessible HTML controls. The meshes are drawer fronts.
- Optional gentle floating motion on peripheral objects only. Disable motion for prefers-reduced-motion. Cap device pixel ratio and pause rendering offscreen.
- The models are static. No website or animation runtime is bundled.

## Rebuild

Run python build.py from this directory with numpy, scipy and Pillow installed. This regenerates the models and preview, overwriting the generated files. The preview uses a simple software renderer. Real-time lighting will vary.
