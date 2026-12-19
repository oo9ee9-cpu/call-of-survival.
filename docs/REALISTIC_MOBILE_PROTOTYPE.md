# OPERATION: LAST FRONTIER — mobile realism prototype

This work is being developed on `feature/realistic-1x1-mobile-prototype`, isolated from `main`.

## First implementation pass
- Adds `src/09b_locomotion.js`, loaded immediately after the existing player module by the ordered build script.
- Tunes walk, jog, sprint, swim, acceleration, deceleration, air control and jump response for a heavier, less arcade-like character.
- Reuses the existing character rig, animation clips, collision handling, camera and touch controls. No existing assets or saves are deleted.

## Important scope
This is a first gameplay tuning pass, not a complete finished game or an APK. The repository currently runs a Three.js game inside its Android WebView shell. It is not a Godot or Unreal project, so this branch keeps the existing working runtime and Android packaging.

## Map size
Confirmed target: a 1 km × 1 km (1 km²) playable combat sector. The current implementation bounds the on-foot player to a 500 m half-extent square centred on the selected map's authored spawn. Existing terrain heightmaps and art assets remain intact. Vehicle boundary handling, minimap clipping, AI spawn bounds and sector-specific settlement/road placement still need dedicated integration; until then this is a bounded on-foot prototype sector, not a fully rebuilt standalone 1 km map.

## Next implementation stages
1. Generate a real 1 km × 1 km training map from the existing licensed terrain/material assets.
2. Add/retune foot planting, start/stop transitions, turning-in-place, crouch/prone locomotion and weapon-ready locomotion.
3. Build and test touch HUD, camera, aiming, firing and reload on Android.
4. Profile frame time, memory, draw calls and thermal behavior on the target phone.
5. Package a signed APK through the repository's Android workflow.

## Verification
The source build concatenates all ordered `src/NN_*.js` modules using `tools/build.py`. The new module is named `09b_...` so it executes after `09_player.js` and before combat modules.
