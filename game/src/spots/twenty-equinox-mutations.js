/** Registry of all 20 Equinox mutation kinds (10 Day + 10 Night) and hit evaluation. */
export const TWENTY_MUTATION_KINDS = 'missing|day|MISSING|left off copy;extra|day|EXTRA|slipped in extra;recolor|day|RECOLOR|painted another hue;count|day|COUNT|piece count altered;flipped|day|FLIPPED|turned opposite way;tilted|day|TILTED|leaning off plumb;resized|day|RESIZED|scaled differently;moved|day|MOVED|shifted along ledge;pattern|day|PATTERN|changed weave stripes;swapped|day|SWAPPED|replaced with prop;window-lit|night|WINDOW LIT|glows amber at dusk;lamp-out|night|LAMP OUT|lamp stays dark;constellation|night|STAR CHART|extra night stars;moon-phase|night|MOON PHASE|moon phase shifted;silhouette|night|SILHOUETTE|attic shadow swapped;sign-glow|night|SIGN GLOW|sign lights differently;beacon-beam|night|BEACON BEAM|beam sweeps opposite;fireflies|night|FIREFLIES|firefly swarm wakes;chimney-sparks|night|EMBERS|chimney sparks rise;reflection|night|REFLECTION|water glow shifted'.split(';').map((r, i) => { const [id, phase, label, hintVerb] = r.split('|'); return { id, index: i + 1, phase, label, hintVerb }; });
export const MUTATION_BY_ID = Object.fromEntries(TWENTY_MUTATION_KINDS.map((k) => [k.id, k]));

export const mapRightPlateToCanonical = (lx, ly, pw, ph, mode) => ({ canonicalX: mode === 'looking-glass-dusk' ? pw - lx : lx, canonicalY: mode === 'inverted-sky' ? ph - ly : ly });
export const mapCanonicalToRightPlate = (cx, cy, pw, ph, mode) => ({ displayX: mode === 'looking-glass-dusk' ? pw - cx : cx, displayY: mode === 'inverted-sky' ? ph - cy : cy });

export function countRemainingByPhase(list) {
  let dayRemaining = 0; let nightRemaining = 0; let foundCount = 0;
  for (const s of list) { if (s.found) foundCount += 1; else if (s.phase === 'night') nightRemaining += 1; else dayRemaining += 1; }
  return { totalCount: list.length, foundCount, remainingCount: dayRemaining + nightRemaining, dayRemaining, nightRemaining };
}

export function evaluatePlateClick(list, cx, cy, ph) {
  let best = null; let minD = Infinity;
  for (const s of list) {
    if (s.found) continue;
    const d = Math.hypot(cx - s.anchorX, cy - s.anchorY);
    if (d <= Math.max(24, s.radius + 11) && d < minD) { best = s; minD = d; }
  }
  if (!best) return { outcome: 'miss', slip: null, inDuskEdge: false };
  if (best.phase === 'night' && ph.phase !== 'night') return { outcome: 'needs-night', slip: best, inDuskEdge: false };
  return { outcome: 'hit', slip: best, inDuskEdge: Boolean(ph.inDuskEdge) };
}
