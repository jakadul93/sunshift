export function createSeededRandom(seed) {
  let s = (seed >>> 0) || 1337;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let m = Math.imul(s ^ (s >>> 15), 1 | s); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296; };
}
export function hashSeedString(txt) { let h = 2166136261; for (let i = 0; i < txt.length; i += 1) h = Math.imul(h ^ txt.charCodeAt(i), 16777619); return h >>> 0; }
export function shuffleWithSeed(items, rng) { const a = items.slice(); for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
