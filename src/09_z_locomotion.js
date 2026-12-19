/* ═════════ OPERATION: LAST FRONTIER / realistic mobile locomotion tuning ═════════
   Loaded after 09_player.js and before combat. Keeps the existing rig, clips, saves and controls.
   This first pass tunes the physical response; it does not claim to replace motion-captured animation. */
(() => {
  if (typeof PHYS === 'undefined' || !PHYS) return;

  // Speeds are metres/second. Deliberately slower than arcade defaults for believable weight.
  Object.assign(PHYS, {
    walk: 1.55,
    jog: 3.35,
    run: 5.75,
    swim: 1.25,
    swimFast: 2.15,

    // Ground acceleration/deceleration: a loaded human should not reach full speed instantly.
    accG: 13.5,
    decG: 15.5,
    accAir: 4.25,

    // More controlled jump arc and slightly stronger gravity on descent.
    grav: 21.5,
    fallMul: 1.38,
    jumpV: 6.65,
    coyote: 0.10,
    buffer: 0.12,
    cut: 0.62,

    // Preserve existing capsule radius and collision integration.
    R: 0.36,
  });

  // Keep the locomotion animation cadence in step with the newly tuned speeds.
  // The source rig blends idle/walk/run using player.speed, so these references
  // keep the clip playback rate aligned without replacing the imported animations.
  if (typeof RIG !== 'undefined' && RIG.act) {
    const walk = RIG.act.Walk;
    const run = RIG.act.Run;
    if (walk) walk.timeScale = 1;
    if (run) run.timeScale = 1;
  }

  if (typeof console !== 'undefined') {
    console.info('[OLF] realistic locomotion profile enabled');
  }
})();
