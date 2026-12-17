/** Diegetic Firefly Lantern hint guide and synchronized 2.2x Brass Loupe state. */
export const createFireflyHintState = (n = 3) => ({ chargesLeft: n, maxCharges: n, hintsUsed: 0, activeTargetId: null, targetX: 0, targetY: 0, targetPhase: 'day', orbitAngle: 0, remainingDuration: 0, loupeEnabled: false, loupeZoom: 2.2, loupeCanonicalX: 230, loupeCanonicalY: 185, loupeVisible: false });

export function releaseFireflyHint(hi, list, pos) {
  if (hi.chargesLeft <= 0) return { released: false, reason: 'No firefly lanterns left on this plate' };
  const open = list.filter((s) => !s.found); if (!open.length) return { released: false, reason: 'All differences already stamped' };
  const t = open.find((s) => (pos < 0.65 ? s.phase === 'night' : s.phase === 'day')) || open[0];
  Object.assign(hi, { chargesLeft: hi.chargesLeft - 1, hintsUsed: hi.hintsUsed + 1, activeTargetId: t.id, targetX: t.anchorX, targetY: t.anchorY, targetPhase: t.phase, remainingDuration: 10.5, orbitAngle: 0.8 });
  return { released: true, targetSlip: t, message: t.phase === 'night' ? 'Firefly circles a LANTERN-LIGHT slip — sweep Night over it!' : 'Firefly circles a DAYLIGHT slip!' };
}

export const clearHintIfFound = (hi, id) => { if (hi.activeTargetId === id) { hi.activeTargetId = null; hi.remainingDuration = 0; } };
export const toggleBrassLoupe = (hi) => (hi.loupeEnabled = !hi.loupeEnabled);
export const updateLoupePointer = (hi, cx, cy, inside) => { hi.loupeVisible = inside; if (inside) { hi.loupeCanonicalX = cx; hi.loupeCanonicalY = cy; } };

export function stepFireflyGuide(hi, dt) {
  if (hi.remainingDuration <= 0 || !hi.activeTargetId) return;
  hi.remainingDuration = Math.max(0, hi.remainingDuration - dt);
  hi.orbitAngle = (hi.orbitAngle + dt * 2.5) % (Math.PI * 2);
  if (hi.remainingDuration <= 0) hi.activeTargetId = null;
}

export function computeFireflyCoordinates(hi) {
  if (!hi.activeTargetId || hi.remainingDuration <= 0) return null;
  const r = 26 + Math.sin(hi.orbitAngle * 2) * 4;
  return { centerX: hi.targetX, centerY: hi.targetY, bugX: hi.targetX + Math.cos(hi.orbitAngle) * r, bugY: hi.targetY + Math.sin(hi.orbitAngle) * r * 0.72, targetPhase: hi.targetPhase, orbitRadius: r, fadeAlpha: Math.min(1, hi.remainingDuration / 1.5) };
}
