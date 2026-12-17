let cachedPaperTile = null;

export function getGouachePaperPattern(ctx) {
  if (!cachedPaperTile) {
    const t = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }); const c = t.getContext('2d');
    c.fillStyle = 'rgba(255,248,232,.02)'; c.fillRect(0, 0, 64, 64);
    for (let i = 0, sd = 918273; i < 220; i += 1) {
      sd = (sd * 1664525 + 1013904223) >>> 0; const x = sd % 64; sd = (sd * 1664525 + 1013904223) >>> 0;
      c.fillStyle = i % 2 ? 'rgba(22,16,12,.04)' : 'rgba(255,240,204,.045)'; c.fillRect(x, sd % 64, 2, 1);
    }
    cachedPaperTile = t;
  }
  return ctx.createPattern(cachedPaperTile, 'repeat');
}

export function applyStorybookPaperFinish(ctx, w, h, ng) {
  ctx.save(); const p = getGouachePaperPattern(ctx); if (p) { ctx.fillStyle = p; ctx.fillRect(0, 0, w, h); }
  const g = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.34, w * 0.5, h * 0.5, w * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, ng ? 'rgba(6,10,24,.24)' : 'rgba(46,30,14,.12)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.restore();
}
