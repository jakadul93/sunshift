import { MUTATION_BY_ID } from '../spots/twenty-equinox-mutations.js';
import { createSeededRandom, shuffleWithSeed } from './seeded-plate-random.js';

function makeSlip(p, kindId, phase, cap, idx) {
  const m = MUTATION_BY_ID[kindId];
  return { id: `slip-${idx}`, propId: p.id, kindId, kindLabel: m ? m.label : kindId.toUpperCase(), phase: m ? m.phase : phase, anchorX: p.anchorX, anchorY: p.anchorY + (p.focusOffsetY || 0), radius: p.hitRadius || 22, caption: cap || m?.hintVerb || 'subtle slip', found: false, foundOrder: 0, awardedPoints: 0, foundInDuskEdge: false };
}

export function planPlateDifferences(bp, pl, opts = {}) {
  const rng = createSeededRandom(opts.overrideSeed || pl.seed); const props = bp.mutableProps || [];
  if (opts.forcedPlan) return opts.forcedPlan.map((s, i) => makeSlip(props.find((p) => p.id === s.propId) || props[i % props.length], s.kindId, s.phase, s.caption, i + 1));
  const chosen = []; const used = new Set(); const counts = {};
  const ok = (c) => chosen.every((e) => Math.hypot(c.anchorX - e.anchorX, c.anchorY + (c.focusOffsetY || 0) - e.anchorY) >= 38);
  for (const [ph, goal] of [['day', pl.daySlips], ['night', pl.nightSlips]]) {
    let picked = 0;
    for (const pr of shuffleWithSeed(props.filter((x) => x.supportedMutations.some((o) => o.phase === ph)), rng)) {
      if (picked >= goal) break; if (used.has(pr.id) || !ok(pr)) continue;
      const opt = pr.supportedMutations.filter((x) => x.phase === ph).sort((a, b) => (counts[a.kindId] || 0) - (counts[b.kindId] || 0))[0];
      if (!opt) continue;
      used.add(pr.id); counts[opt.kindId] = (counts[opt.kindId] || 0) + 1; picked += 1;
      chosen.push(makeSlip(pr, opt.kindId, ph, opt.caption, chosen.length + 1));
    }
  }
  return chosen;
}

export const buildMutationLookupMap = (diffs) => Object.fromEntries(diffs.map((s) => [s.propId, s]));
