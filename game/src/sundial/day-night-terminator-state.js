/** Horizontal Sunset-Descent Sundial geometry, inertia sweep, and Dusk-Edge x2 corridor math. */
export const DUSK_SLANT_PX = 24;
export const DUSK_EDGE_HALF_WIDTH = 36;
export const ECLIPSE_CORRIDOR_HALF_WIDTH = 76;

export const clampUnit = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const createSundialState = (pos = 0.54, wingModeId = 'clear-equinox') => ({ position: clampUnit(pos), targetPosition: clampUnit(pos), velocity: 0, wingModeId, duskEdgePulse: 0, totalSweeps: 0, lastDirection: 0 });

export function setSundialTarget(sd, next) {
  const cl = clampUnit(next); const d = cl - sd.targetPosition;
  if (Math.abs(d) > 0.002) { const dir = d > 0 ? 1 : -1; if (dir !== sd.lastDirection && sd.lastDirection) sd.totalSweeps += 1; sd.lastDirection = dir; }
  sd.targetPosition = cl;
}

export const nudgeSundial = (sd, step) => setSundialTarget(sd, sd.targetPosition + step);

export function stepSundialMotion(sd, dt) {
  const diff = sd.targetPosition - sd.position; sd.velocity = diff * 14.5;
  sd.position = clampUnit(sd.position + sd.velocity * dt);
  if (Math.abs(diff) < 0.0005) { sd.position = sd.targetPosition; sd.velocity = 0; }
  sd.duskEdgePulse = (sd.duskEdgePulse + dt * 2.6) % (Math.PI * 2); return sd.position;
}

export const terminatorBoundaryY = (pos, nx, ph) => pos * (ph + DUSK_SLANT_PX * 1.4) - DUSK_SLANT_PX * 0.7 + (nx - 0.5) * DUSK_SLANT_PX;

export function evaluatePointPhase(sd, px, py, pw, ph) {
  const sy = terminatorBoundaryY(sd.position, px / Math.max(1, pw), ph);
  if (sd.wingModeId === 'eclipse-lantern') { const dist = Math.abs(py - sy); return { phase: dist <= ECLIPSE_CORRIDOR_HALF_WIDTH ? 'night' : 'day', inDuskEdge: Math.abs(dist - ECLIPSE_CORRIDOR_HALF_WIDTH) <= DUSK_EDGE_HALF_WIDTH * 0.8, boundaryY: sy }; }
  if (sd.wingModeId === 'four-watch-split') { const q = (py < ph * 0.5 ? 0 : 2) + (px < pw * 0.5 ? 0 : 1); const p = (sd.position + q * 0.25) % 1; return { phase: p >= 0.45 && p <= 0.92 ? 'night' : 'day', inDuskEdge: Math.min(Math.abs(p - 0.45), Math.abs(p - 0.92)) <= 0.11, boundaryY: sy }; }
  const s = sy - py; return { phase: s >= 0 ? 'night' : 'day', inDuskEdge: Math.abs(s) <= DUSK_EDGE_HALF_WIDTH, boundaryY: sy };
}

export function buildNightClipPolygon(sd, pw, ph) {
  const ly = terminatorBoundaryY(sd.position, 0, ph); const ry = terminatorBoundaryY(sd.position, 1, ph);
  if (sd.wingModeId === 'eclipse-lantern') return [{ pointX: 0, pointY: ly - ECLIPSE_CORRIDOR_HALF_WIDTH }, { pointX: pw, pointY: ry - ECLIPSE_CORRIDOR_HALF_WIDTH }, { pointX: pw, pointY: ry + ECLIPSE_CORRIDOR_HALF_WIDTH }, { pointX: 0, pointY: ly + ECLIPSE_CORRIDOR_HALF_WIDTH }];
  return [{ pointX: 0, pointY: -8 }, { pointX: pw, pointY: -8 }, { pointX: pw, pointY: ry }, { pointX: 0, pointY: ly }];
}

export function describeSundialLabel(sd) {
  const pct = Math.round(sd.position * 100);
  return `${sd.wingModeId === 'eclipse-lantern' ? `ECLIPSE ${pct}%` : sd.wingModeId === 'four-watch-split' ? `FOUR-WATCH ${pct}%` : `${pct}% NIGHT`} · DUSK EDGE x2`;
}
