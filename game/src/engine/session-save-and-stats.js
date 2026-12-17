const STORAGE_KEY = 'sunshift_equinox_archive_v1';
export const createDefaultArchiveStats = () => ({ provedPlates: {}, codexCounts: {}, totalFoundAllTime: 0, totalStars: 0 });

export function loadArchiveStats() {
  try {
    const p = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
    return p ? { provedPlates: p.provedPlates || {}, codexCounts: p.codexCounts || {}, totalFoundAllTime: +(p.totalFoundAllTime || 0), totalStars: +(p.totalStars || 0) } : createDefaultArchiveStats();
  } catch { return createDefaultArchiveStats(); }
}

export const saveArchiveStats = (st) => { try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch { /* ignore */ } };

export function recordPlateCompletion(st, num, stars, score, slips) {
  const prev = st.provedPlates[num]; st.provedPlates[num] = { stars: Math.max(prev?.stars || 0, stars), score: Math.max(prev?.score || 0, score) };
  for (const s of slips) if (s.found) { st.codexCounts[s.kindId] = (st.codexCounts[s.kindId] || 0) + 1; st.totalFoundAllTime += 1; }
  st.totalStars = Object.values(st.provedPlates).reduce((a, r) => a + (r.stars || 0), 0); saveArchiveStats(st); return st;
}

export function buildShowcaseArchiveStats() {
  const st = createDefaultArchiveStats();
  const keys = 'missing,extra,recolor,count,flipped,tilted,resized,moved,pattern,swapped,window-lit,lamp-out,constellation,moon-phase,silhouette,sign-glow,beacon-beam,fireflies,chimney-sparks,reflection'.split(',');
  const vals = [74, 52, 68, 61, 43, 39, 34, 29, 46, 31, 82, 71, 58, 49, 55, 44, 36, 48, 37, 41];
  st.codexCounts = Object.fromEntries(keys.map((k, i) => [k, vals[i]]));
  st.totalFoundAllTime = vals.reduce((a, b) => a + b, 0);
  for (let n = 1; n <= 104; n += 1) st.provedPlates[n] = { stars: n <= 52 ? 3 : n <= 86 ? (n % 3 ? 3 : 2) : 2, score: 3200 + (n % 9) * 210 };
  st.totalStars = Object.values(st.provedPlates).reduce((a, r) => a + r.stars, 0); return st;
}
