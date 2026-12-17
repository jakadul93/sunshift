const unpackPlan = (s) => s.split(';').map((r) => { const [propId, kindId, phase, caption] = r.split('|'); return { propId, kindId, phase, caption }; });
const HERO_PLAN = unpackPlan('clock-barrels|swapped|day|barrels swapped for crate;clock-bakery-awning|recolor|day|guildhouse awning recoloured;clock-left-window|window-lit|night|west gable window unlit;clock-attic-window|silhouette|night|attic cat became hourglass;clock-flowerpot|swapped|day|flowerpot swapped for birdcage;clock-baker|recolor|day|baker coat painted teal;clock-moon|moon-phase|night|crescent moon turned full;clock-constellation|constellation|night|extra stars in constellation;clock-chimney|chimney-sparks|night|chimney embers rising');
const TWIST_PLAN = unpackPlan('pier-awning|recolor|day|pier awning painted teal;pier-barrels|swapped|day|fish barrels swapped for crate;pier-beacon|beacon-beam|night|lighthouse beam sweeps opposite;pier-boat-left|pattern|day|crimson pennant on sail;pier-gull|extra|day|extra gull on boathouse roof;pier-lamp|lamp-out|night|wharf lantern post stays dark;pier-reflection|reflection|night|sea lantern reflection cyan;pier-moon|moon-phase|night|sea moon turned full');
const RECAP_PLAN = unpackPlan('alpine-clock|resized|day|station clock dial enlarged;alpine-awning|recolor|day|chalet awning painted teal;alpine-barrels|swapped|day|cellar barrels swapped for crate;alpine-bench|recolor|day|snowy bench painted sea-green;alpine-window-left|silhouette|night|chalet cat became stacked books;alpine-lamp|lamp-out|night|station lantern stays dark;alpine-pine-left|fireflies|night|fireflies awake in spruce pine;alpine-moon|moon-phase|night|alpine crescent turned full');

export function parseRequestedShotMode() {
  const k = (new URLSearchParams(window.location.search).get('shot') || '').toLowerCase();
  return ['hero', 'twist', 'codex', 'atlas', 'recap'].includes(k) ? k : null;
}

const stampPreset = (app, help, pairs) => pairs.forEach(([i, d]) => { const s = app.differencesList[i]; if (!s) return; s.found = true; s.foundOrder = i + 1; const r = help.stampDifference(s, { inDuskEdge: Boolean(d), foundOrder: i + 1, initialAge: 0.4, popupInitialAge: 99, pinnedPopup: true }); s.awardedPoints = r.awardedPoints; s.foundInDuskEdge = Boolean(d); });

export function applyHeroShowcaseState(app, help) {
  app.loadPlateByNumber(73, { forcedPlan: HERO_PLAN }); help.setSundialImmediate(0.55);
  Object.assign(app.clockState, { remainingSeconds: 104, bellsRung: 1, running: false });
  stampPreset(app, help, [[0, 0], [1, 0], [2, 1], [3, 1]]);
  const m = app.differencesList[6];
  if (m) Object.assign(app.hintState, { chargesLeft: 2, hintsUsed: 1, activeTargetId: m.id, targetX: m.anchorX, targetY: m.anchorY, targetPhase: 'night', remainingDuration: 9, orbitAngle: 0.55 });
  help.showToast('Found #4 of 9: Attic cat became hourglass  ·  +600 DUSK EDGE x2');
}

export function applyTwistShowcaseState(app, help) {
  app.loadPlateByNumber(27, { forcedPlan: TWIST_PLAN }); help.setSundialImmediate(0.58);
  Object.assign(app.clockState, { remainingSeconds: 52, bellsRung: 2, running: false });
  stampPreset(app, help, [[0, 0], [1, 0], [2, 1]]);
  Object.assign(app.hintState, { loupeEnabled: true, loupeVisible: true, loupeCanonicalX: 112, loupeCanonicalY: 332 });
  help.showToast('WING II · MIRROR DUSK — Plate B is mirrored!  2.2x Loupe revealing sail pennant');
}

export function applyRecapShowcaseState(app, help) {
  app.loadPlateByNumber(52, { forcedPlan: RECAP_PLAN }); help.setSundialImmediate(0.54);
  Object.assign(app.clockState, { remainingSeconds: 82, bellsRung: 1, missCount: 0, running: false });
  stampPreset(app, help, app.differencesList.map((_, i) => [i, i === 4 || i === 6 ? 1 : 0]));
}
