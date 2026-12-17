/** Diegetic Midnight Belltower countdown clock, 3 warning tolls, and miss-click penalties. */
export const MISS_TIME_PENALTY_SECONDS = 7;
export const createMidnightClock = (s = 165) => ({ totalSeconds: s, remainingSeconds: s, elapsedSeconds: 0, running: false, expired: false, missCount: 0, totalPenaltySeconds: 0, bellsRung: 0, lastBellFlash: 0, penaltyFlash: 0 });
export const startMidnightClock = (c) => { c.running = true; };
export const pauseMidnightClock = (c) => { c.running = false; };

export function stepMidnightClock(c, dt) {
  c.lastBellFlash = Math.max(0, c.lastBellFlash - dt); c.penaltyFlash = Math.max(0, c.penaltyFlash - dt);
  if (!c.running || c.expired) return { bellTriggered: false, expiredNow: false };
  c.elapsedSeconds += dt; c.remainingSeconds = Math.max(0, c.remainingSeconds - dt);
  const r = 1 - c.remainingSeconds / Math.max(1, c.totalSeconds);
  const exp = r >= 0.82 ? 3 : r >= 0.56 ? 2 : r >= 0.3 ? 1 : 0;
  let bellTriggered = false;
  if (exp > c.bellsRung) { c.bellsRung = exp; c.lastBellFlash = 1.4; bellTriggered = true; }
  const expiredNow = c.remainingSeconds <= 0;
  if (expiredNow) { c.expired = true; c.running = false; }
  return { bellTriggered, expiredNow };
}

export function applyMissTimePenalty(c, p = MISS_TIME_PENALTY_SECONDS) {
  c.missCount += 1; c.totalPenaltySeconds += p; c.remainingSeconds = Math.max(0, c.remainingSeconds - p); c.penaltyFlash = 1.1;
  if (c.remainingSeconds <= 0) { c.expired = true; c.running = false; }
  return c.remainingSeconds;
}

export function formatMidnightCountdown(sec) { const s = Math.max(0, Math.ceil(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

export function computeClockUrgency(c) {
  const rl = c.remainingSeconds / Math.max(1, c.totalSeconds);
  return { ratioLeft: rl, progressToMidnight: 1 - rl, bellsLeft: Math.max(0, 3 - c.bellsRung), urgencyTier: rl <= 0.18 ? 'critical' : rl <= 0.4 ? 'warning' : 'steady', formattedLeft: formatMidnightCountdown(c.remainingSeconds) };
}
