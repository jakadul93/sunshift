/** SUNSHIFT boot loop wiring Sundial sweep, Midnight clock, 20 mutations, stamps, Firefly & screens. */
import * as dialApi from './sundial/day-night-terminator-state.js';
import * as clockApi from './clock/midnight-bell-countdown.js';
import * as spotsApi from './spots/twenty-equinox-mutations.js';
import * as feelApi from './feel/compass-stamp-and-chain.js';
import * as hintApi from './hint/firefly-lantern-guide.js';
import { STORYBOOK_INK } from './art/storybook-ink-painter.js';
import * as stageApi from './render/twin-plate-canvas-composer.js';
import * as hudApi from './ledger/plate-hud-and-atlas-ui.js';
import { createSunshiftAudioSynth } from './audio/chime-bell-and-stamp-synth.js';
import { WING_BY_ID } from './engine/campaign-wings-manifest.js';
import { ALL_EQUINOX_PLATES, getPlateByNumber } from './engine/world-archive-catalog.js';
import { planPlateDifferences } from './engine/plate-difference-planner.js';
import { buildTwinPlateBuffers } from './engine/plate-buffer-cache.js';
import * as saveApi from './engine/session-save-and-stats.js';
import { composeWorldBlueprint } from './worlds/world-composer-registry.js';
import { drawMidnightArcGauge } from './screens/midnight-arc-bezel-painter.js';
import * as ribbonApi from './screens/dusk-ribbon-and-loupe-painter.js';
import { drawStampsAndFeedback } from './screens/stamp-and-callout-painter.js';
import { renderCodexScreen } from './screens/codex-micro-pair-view.js';
import { renderWorldAtlasScreen } from './screens/world-atlas-gallery-view.js';
import { renderRecapVerdictScreen } from './screens/recap-verdict-modal-view.js';
import { renderTitleCurtain } from './screens/title-curtain-overlay.js';
import { bindAtelierInputControls } from './screens/hint-and-loupe-controls.js';
import { computePlateVerdict } from './screens/plate-scoring-and-ranks.js';
import * as shotApi from './screens/shot-showcase-presets.js';

export function bootSunshiftAtelier() {
  const dom = hudApi.collectAtelierDomNodes(); const ctx = dom.twinCanvas.getContext('2d');
  const sfx = createSunshiftAudioSynth(); const shot = shotApi.parseRequestedShotMode();
  const stats = shot ? saveApi.buildShowcaseArchiveStats() : saveApi.loadArchiveStats();
  const gfx = { drawDuskRibbon: ribbonApi.drawDuskRibbonOverlay, drawCenterCompassDivider: ribbonApi.drawCenterCompassDivider, drawStampsAndPopups: drawStampsAndFeedback, drawSyncedLoupe: ribbonApi.drawSyncedBrassLoupe };
  let plate = getPlateByNumber(1), wing = WING_BY_ID['clear-equinox'], diffs = [], bufs = null, overlay = null, whisperT = 0, lastMs = performance.now();
  let dial = dialApi.createSundialState(0.55, 'clear-equinox'), clk = clockApi.createMidnightClock(165), chain = feelApi.createFeedbackChainState(), hint = hintApi.createFireflyHintState(3);
  const say = (m, t = 2.4) => { hudApi.showWhisperNotice(dom, m); whisperT = t; };
  const toCanon = (h) => (h.panelSide === 'right' ? spotsApi.mapRightPlateToCanonical(h.localX, h.localY, stageApi.PLATE_WIDTH, stageApi.PLATE_HEIGHT, wing.id) : { canonicalX: h.localX, canonicalY: h.localY });

  function loadPlate(num, opts = {}) {
    plate = getPlateByNumber(num); wing = WING_BY_ID[plate.wingId];
    const bp = composeWorldBlueprint(plate.worldId, plate.editionIndex);
    diffs = planPlateDifferences(bp, plate, opts); bufs = buildTwinPlateBuffers(bp, plate.worldId, diffs);
    dial = dialApi.createSundialState(wing.initialSundial, wing.id); clk = clockApi.createMidnightClock(wing.durationSeconds);
    chain = feelApi.createFeedbackChainState(); hint = hintApi.createFireflyHintState(wing.fireflyCharges); overlay = null;
    hudApi.setActiveOverlayScreen(dom, null); hudApi.showWhisperNotice(dom, '');
    if (!shot) clockApi.startMidnightClock(clk);
    paint();
  }

  function openView(kind) {
    overlay = kind; clockApi.pauseMidnightClock(clk);
    if (kind === 'codex') renderCodexScreen(dom.codexOverlay, stats, closeViews);
    else if (kind === 'atlas') renderWorldAtlasScreen(dom.atlasOverlay, stats, plate.plateNumber, loadPlate, closeViews);
    else if (kind === 'title') renderTitleCurtain(dom.titleOverlay, stats, { onStartPlay: () => { closeViews(); clockApi.startMidnightClock(clk); }, onOpenAtlas: () => openView('atlas'), onOpenCodex: () => openView('codex') });
    else if (kind === 'recap') {
      const verdict = computePlateVerdict(plate, wing, clk, chain, diffs);
      if (verdict.victory && !shot) { saveApi.recordPlateCompletion(stats, plate.plateNumber, verdict.starsEarned, verdict.totalScore, diffs); sfx.playVictoryFanfare(); }
      renderRecapVerdictScreen(dom.recapOverlay, verdict, bufs, { onOpenCodex: () => openView('codex'), onOpenAtlas: () => openView('atlas'), onReplayFresh: () => loadPlate(plate.plateNumber, { overrideSeed: Date.now() >>> 0 }), onNextPlate: () => loadPlate((plate.plateNumber % ALL_EQUINOX_PLATES.length) + 1) });
    }
    hudApi.setActiveOverlayScreen(dom, kind);
  }

  function closeViews() {
    overlay = null; hudApi.setActiveOverlayScreen(dom, null);
    if (!shot && !clk.expired && spotsApi.countRemainingByPhase(diffs).remainingCount > 0) clockApi.startMidnightClock(clk);
  }

  function onStageClick(px, py) {
    if (overlay) return;
    const hit = stageApi.hitTestStagePanels(px, py); if (!hit) return;
    const { canonicalX: cx, canonicalY: cy } = toCanon(hit);
    const res = spotsApi.evaluatePlateClick(diffs, cx, cy, dialApi.evaluatePointPhase(dial, cx, cy, stageApi.PLATE_WIDTH, stageApi.PLATE_HEIGHT));
    if (res.outcome === 'needs-night') { say('Hidden in daylight — slide Sundial (E) to sweep Lantern-Light here!', 2.4); sfx.playSundialRatchet(); return; }
    if (res.outcome === 'miss') { feelApi.recordMissClick(chain, cx, cy, hit.panelSide); clockApi.applyMissTimePenalty(clk); sfx.playMissThud(); say('No slip there (-7s to Midnight)', 1.5); if (clk.expired) openView('recap'); return; }
    const s = res.slip; s.found = true; s.foundOrder = spotsApi.countRemainingByPhase(diffs).foundCount;
    const got = feelApi.recordFoundDifference(chain, s, { inDuskEdge: res.inDuskEdge, foundOrder: s.foundOrder });
    s.awardedPoints = got.awardedPoints; s.foundInDuskEdge = res.inDuskEdge;
    hintApi.clearHintIfFound(hint, s.id); sfx.playFindStampChime(got.streak, s.phase === 'night', res.inDuskEdge);
    say(`Found #${s.foundOrder} of ${diffs.length}: ${s.caption}  ·  +${got.awardedPoints}${res.inDuskEdge ? ' DUSK EDGE x2' : ''}`, 2.6);
    if (spotsApi.countRemainingByPhase(diffs).remainingCount === 0) setTimeout(() => openView('recap'), 520);
  }

  function paint() {
    hudApi.syncAtelierHud(dom, { plateRecord: plate, wingMode: wing, counts: spotsApi.countRemainingByPhase(diffs), differencesList: diffs, chainState: chain, hintState: hint, sundialLabel: dialApi.describeSundialLabel(dial), sundialPercent: dial.position * 100, muted: sfx.isMuted() });
    drawMidnightArcGauge(dom.midnightArcCanvas, clk);
    if (bufs) stageApi.composeTwinEquinoxPlates(ctx, bufs, { inkToken: STORYBOOK_INK, sundialState: dial, chainState: chain, hintState: hint, wingMode: wing }, gfx);
  }

  const input = bindAtelierInputControls(dom, {
    onTriggerHint() { if (overlay) return; const o = hintApi.releaseFireflyHint(hint, diffs, dial.position); if (o.released) sfx.playFireflyTwinkle(); say(o.released ? o.message : o.reason, 2.2); },
    onToggleLoupe: () => !overlay && say(hintApi.toggleBrassLoupe(hint) ? 'Brass Loupe 2.2x active' : 'Brass Loupe stowed', 1.5),
    onToggleCodex: () => (overlay === 'codex' ? closeViews() : openView('codex')),
    onToggleAtlas: () => (overlay === 'atlas' ? closeViews() : openView('atlas')),
    onToggleMute: () => { sfx.toggleMuted(); paint(); }, onRestartPlate: () => loadPlate(plate.plateNumber), onCloseOverlays: closeViews,
    onSundialSlider: (p) => { dialApi.setSundialTarget(dial, p); sfx.playSundialRatchet(); }, onCanvasClick: onStageClick,
    onCanvasHover(x, y) { const h = stageApi.hitTestStagePanels(x, y); if (!h) return hintApi.updateLoupePointer(hint, 0, 0, false); const c = toCanon(h); hintApi.updateLoupePointer(hint, c.canonicalX, c.canonicalY, true); },
    onCanvasLeave: () => hintApi.updateLoupePointer(hint, 0, 0, false),
  });
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastMs) / 1000)); lastMs = now;
    if (!overlay && !shot) {
      const d = input.getHeldDirection(); if (d) { dialApi.nudgeSundial(dial, d * dt * 0.65); sfx.playSundialRatchet(); }
      dialApi.stepSundialMotion(dial, dt); const tk = clockApi.stepMidnightClock(clk, dt);
      if (tk.bellTriggered) sfx.playMidnightBellToll(); if (tk.expiredNow) openView('recap');
      feelApi.stepFeedbackAnimations(chain, dt); hintApi.stepFireflyGuide(hint, dt);
      if (whisperT > 0 && (whisperT = Math.max(0, whisperT - dt)) === 0) hudApi.showWhisperNotice(dom, '');
    }
    paint(); requestAnimationFrame(frame);
  }
  const ad = { get clockState() { return clk; }, get differencesList() { return diffs; }, get hintState() { return hint; }, loadPlateByNumber: loadPlate };
  const pr = { setSundialImmediate: (p) => { dial.position = dial.targetPosition = p; }, stampDifference: (s, o) => feelApi.recordFoundDifference(chain, s, o), showToast: (m) => hudApi.showWhisperNotice(dom, m) };
  if (shot === 'hero') { shotApi.applyHeroShowcaseState(ad, pr); paint(); }
  else if (shot === 'twist') { shotApi.applyTwistShowcaseState(ad, pr); paint(); }
  else if (shot === 'recap') { shotApi.applyRecapShowcaseState(ad, pr); paint(); openView('recap'); }
  else { loadPlate(1); openView(shot || 'title'); }
  window.__SUNSHIFT_READY__ = true; requestAnimationFrame(frame);
}

bootSunshiftAtelier();
