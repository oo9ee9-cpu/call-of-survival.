# SKY FRONT — Air Combat Prototype

This is a new, standalone mobile-first 3D air-combat prototype inside the repository. It does not replace or edit the existing Call of Survival game.

## Current prototype
- A 1 km × 1 km arena represented by two equal island/base areas.
- One blue and one red airbase with runways.
- Procedural placeholder fighter aircraft (not final imported aircraft assets).
- Touch joystick, pitch/roll/yaw steering, throttle boost, braking and climb.
- Chase camera and altitude/speed HUD.
- Basic target aircraft and homing game missiles.
- Fictional perimeter air-defense launchers that react to hostile aircraft entering range.
- Simple hit points and aircraft damage feedback.

## Run
Serve the repository root with a local HTTP server, then open `/air-combat/` in a modern browser. Three.js is loaded from the repository's existing local cache at `/cdn/cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`.

## Not finished yet
This is an initial playable systems prototype, not a finished realistic flight simulator. Imported aircraft models, radar UI, runway takeoff/landing, advanced flight aerodynamics, terrain detail, effects/audio, AI variety, optimization and Android APK packaging remain future work. Existing source assets must be checked for aircraft compatibility before importing; this prototype currently uses procedural aircraft geometry.
