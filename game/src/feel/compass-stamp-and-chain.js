/** Brass compass-rose find stamps, Dusk-Edge x2 sparks, streak chain, and miss tremor. */
export const BASE_FIND_POINTS = 150;
export const STREAK_STEP_POINTS = 50;
export const createFeedbackChainState = () => ({ streak: 0, bestStreak: 0, score: 0, duskEdgeFinds: 0, stamps: [], floatingPopups: [], sparks: [], missRipples: [], boardShake: 0 });

export function recordFoundDifference(ch, slip, opts = {}) {
  const dusk = Boolean(opts.inDuskEdge); const ord = Number(opts.foundOrder || ch.stamps.length + 1);
  ch.streak += 1; ch.bestStreak = Math.max(ch.bestStreak, ch.streak);
  const pts = (BASE_FIND_POINTS + (ch.streak - 1) * STREAK_STEP_POINTS) * (dusk ? 2 : 1);
  if (dusk) ch.duskEdgeFinds += 1;
  ch.score += pts;
  const stampEntry = { slipId: slip.id, orderNumber: ord, anchorX: slip.anchorX, anchorY: slip.anchorY, radius: Math.max(20, slip.radius), phase: slip.phase, kindLabel: slip.kindLabel, caption: slip.caption, inDuskEdge: dusk, awardedPoints: pts, ageSeconds: opts.initialAge ?? 0 };
  ch.stamps.push(stampEntry);
  ch.floatingPopups.push({ anchorX: slip.anchorX, anchorY: Math.max(36, slip.anchorY - 26), primaryText: `+${pts}${dusk ? ' · DUSK EDGE x2' : ch.streak >= 2 ? ` · x${ch.streak} STREAK` : ''}`, secondaryText: `${slip.kindLabel} · ${slip.caption}`, phase: slip.phase, inDuskEdge: dusk, ageSeconds: opts.popupInitialAge ?? 0, maxAgeSeconds: opts.pinnedPopup ? 999 : 2.3 });
  spawnCompassSparks(ch, slip.anchorX, slip.anchorY, slip.phase, dusk);
  return { awardedPoints: pts, streak: ch.streak, stampEntry };
}

export function recordMissClick(ch, cx, cy, panelSide) { ch.streak = 0; ch.boardShake = 0.34; ch.missRipples.push({ anchorX: cx, anchorY: cy, panelSide, ageSeconds: 0, maxAgeSeconds: 0.72 }); }

export function spawnCompassSparks(ch, ox, oy, phase, dusk) {
  const n = dusk ? 18 : 12;
  for (let i = 0; i < n; i += 1) {
    const a = (Math.PI * 2 * i) / n + (i % 2) * 0.14; const sp = (dusk ? 64 : 48) + (i % 4) * 14;
    ch.sparks.push({ posX: ox, posY: oy, velX: Math.cos(a) * sp, velY: Math.sin(a) * sp, color: dusk ? '#ffe47a' : phase === 'night' ? '#8fb6ff' : '#f7b946', size: dusk ? 3.4 : 2.6, ageSeconds: 0, maxAgeSeconds: 0.65 + (i % 3) * 0.15 });
  }
}

export function stepFeedbackAnimations(ch, dt) {
  ch.boardShake = Math.max(0, ch.boardShake - dt);
  for (const s of ch.stamps) s.ageSeconds += dt;
  ch.floatingPopups = ch.floatingPopups.filter((p) => (p.ageSeconds += dt) < p.maxAgeSeconds);
  ch.sparks = ch.sparks.filter((s) => { s.ageSeconds += dt; s.posX += s.velX * dt; s.posY += s.velY * dt; s.velX *= 0.94; s.velY *= 0.94; return s.ageSeconds < s.maxAgeSeconds; });
  ch.missRipples = ch.missRipples.filter((r) => (r.ageSeconds += dt) < r.maxAgeSeconds);
}
