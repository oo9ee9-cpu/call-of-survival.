# SKY FRONT — standalone mobile air-combat prototype

A separate game mode/project folder in this repository. The existing Call of Survival source and the repository's `main` branch are not replaced.

## Playable prototype contents
- 1 km × 1 km arena with two opposing island/base areas.
- Two airfields with runway markings, hangar blocks and perimeter scenery.
- Procedural placeholder fighter aircraft for the player and opposing side.
- Touch joystick for pitch/yaw/roll steering, climb, boost and braking.
- Chase camera, speed and altitude display, and aircraft health indicators.
- Limited player missile supply, target aircraft hit points and destruction feedback.
- Fictional perimeter air-defence launchers that fire when an opposing aircraft enters range.
- Locally cached Three.js dependency; no runtime CDN dependency for the renderer.

## Browser preview
Serve the repository root over HTTP and open `/air-combat/`. A modern mobile browser is recommended. Opening the HTML directly as a file may block local asset loading.

## Android APK
The `.github/workflows/sky-front-android.yml` workflow packages this standalone page as the Android app's launch screen and publishes a debug APK artifact named `SKY-FRONT-Android-Debug`. Open the workflow run in GitHub Actions and download that artifact after a successful run.

## Known limitations — prototype, not a finished simulator
- Aircraft are procedural placeholder meshes; the existing repository aircraft/vehicle assets have not yet been validated and integrated into this new mode.
- Flight is arcade-style and needs a full aerodynamic model, stall/overspeed behavior, realistic takeoff and landing.
- Radar display, multiple aircraft selection, player-vs-player networking, missions, sound, detailed terrain, damage parts, and performance profiling remain future stages.
- Air-defence and missile behavior are simplified gameplay simulation, not real-world weapon guidance.
- The APK workflow has to complete successfully before an APK can be called ready. It is a debug build and has not yet been tested on a physical Android device.


Runtime dependency: the matching Three.js r128 GLTFLoader is bundled under `cdn/cdnjs.cloudflare.com/ajax/libs/three.js/r128/examples/js/loaders/GLTFLoader.js` and packaged with the Android assets for offline model loading.
