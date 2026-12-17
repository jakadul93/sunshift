/** Storybook cel-shaded dark-ink painter primitives: facades, roof shingles, garlands, flowerboxes & arches. */
export const STORYBOOK_INK = '#1b1411';

export const configureInkStroke = (ctx, w = 2, col = STORYBOOK_INK) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = ctx.lineCap = 'round'; };
export function drawLineSegments(ctx, segs, w = 1.8, col = STORYBOOK_INK) { configureInkStroke(ctx, w, col); ctx.beginPath(); for (const [a, b, c, d] of segs) { ctx.moveTo(a, b); ctx.lineTo(c, d); } ctx.stroke(); }
export function drawInkedRect(ctx, x, y, w, h, f, sh = null, ink = 2) {
  ctx.fillStyle = f; ctx.fillRect(x, y, w, h);
  if (sh) {
    const gr = ctx.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, 'rgba(255,248,224,.14)'); gr.addColorStop(0.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, sh);
    ctx.fillStyle = gr; ctx.fillRect(x, y, w, h); ctx.fillStyle = sh; ctx.fillRect(x + w * 0.74, y, w * 0.26, h); ctx.fillRect(x, y + h * 0.88, w, h * 0.12);
  }
  configureInkStroke(ctx, ink); ctx.strokeRect(x, y, w, h);
}
export function drawInkedPolygon(ctx, pts, f, ink = 2, col = STORYBOOK_INK) { if (pts.length < 3) return; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); if (f) { ctx.fillStyle = f; ctx.fill(); } if (ink > 0) { configureInkStroke(ctx, ink, col); ctx.stroke(); } }
export function drawInkedCircle(ctx, cx, cy, r, f, ink = 1.9, col = STORYBOOK_INK) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); if (f) { ctx.fillStyle = f; ctx.fill(); } if (ink > 0) { configureInkStroke(ctx, ink, col); ctx.stroke(); } }
export function drawRadialLanternGlow(ctx, cx, cy, r, inner, outer = 'rgba(255,192,82,0)') { const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r); g.addColorStop(0, inner); g.addColorStop(0.45, inner.replace(/[\d.]+\)$/, '0.32)')); g.addColorStop(1, outer); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }

export const createInkPen = (ctx, ng) => ({
  tone: (d, l) => (ng ? d : l), stroke: (w = 2, c = STORYBOOK_INK) => configureInkStroke(ctx, w, c),
  rect: (x, y, w, h, f, i = 1.8, s = null) => drawInkedRect(ctx, x, y, w, h, f, s, i),
  poly: (p, f, i = 1.8, c = STORYBOOK_INK) => drawInkedPolygon(ctx, p, f, i, c),
  circ: (x, y, r, f, i = 1.8, c = STORYBOOK_INK) => drawInkedCircle(ctx, x, y, r, f, i, c),
  segs: (s, i = 1.8, c = STORYBOOK_INK) => drawLineSegments(ctx, s, i, c),
  glow: (x, y, r, c) => drawRadialLanternGlow(ctx, x, y, r, c),
});

export function drawGableRoof(ctx, l, by, w, rh, col, sh, tr) {
  const px = l + w * 0.5; const py = by - rh; const p = [[l - 5, by], [px, py], [l + w + 5, by]];
  drawInkedPolygon(ctx, p, col, 0); drawInkedPolygon(ctx, [[px, py], [l + w + 5, by], [l + w * 0.54, by]], sh, 0);
  ctx.save(); ctx.beginPath(); ctx.moveTo(p[0][0], by); ctx.lineTo(px, py); ctx.lineTo(p[2][0], by); ctx.closePath(); ctx.clip();
  ctx.strokeStyle = 'rgba(27,20,17,.28)'; ctx.lineWidth = 1.2;
  for (let y = py + 9; y < by; y += 8) for (let x = l - 6; x < l + w + 6; x += 11) { ctx.beginPath(); ctx.arc(x + ((y / 8) % 2) * 5, y, 5.5, 0, Math.PI); ctx.stroke(); }
  ctx.restore(); drawInkedPolygon(ctx, p, null, 2.2);
  if (tr) { ctx.beginPath(); ctx.moveTo(p[0][0], by); ctx.lineTo(px, py); ctx.lineTo(p[2][0], by); configureInkStroke(ctx, 3, tr); ctx.stroke(); configureInkStroke(ctx, 1.4); ctx.stroke(); }
}

export function drawScallopedAwning(ctx, l, t, w, h, cA, cB, pat = 'striped') {
  const n = Math.max(4, Math.round(w / 11)); const sw = w / n;
  for (let i = 0; i < n; i += 1) {
    const sx = l + i * sw; const alt = i % 2 === 1; ctx.fillStyle = alt ? cB : cA;
    ctx.beginPath(); ctx.moveTo(sx, t); ctx.lineTo(sx + sw, t); ctx.lineTo(sx + sw, t + h - 4); ctx.arc(sx + sw * 0.5, t + h - 4, sw * 0.5, 0, Math.PI); ctx.closePath(); ctx.fill();
    if (pat === 'checkered') { ctx.fillStyle = alt ? cA : cB; ctx.fillRect(sx, t + h * 0.44, sw, h * 0.34); }
    configureInkStroke(ctx, 1.5); ctx.stroke();
  }
}

export function drawArchway(ctx, cx, by, w, h, f, tr) {
  const hw = w * 0.5; ctx.beginPath(); ctx.moveTo(cx - hw, by); ctx.lineTo(cx - hw, by - h + hw); ctx.arc(cx, by - h + hw, hw, Math.PI, 0); ctx.lineTo(cx + hw, by); ctx.closePath(); ctx.fillStyle = f; ctx.fill();
  if (tr) { configureInkStroke(ctx, 3.2, tr); ctx.stroke(); } configureInkStroke(ctx, 1.9); ctx.stroke();
}

export const drawTimberCrossBeams = (ctx, l, t, w, h, col) => drawLineSegments(ctx, [[l, t + h * 0.5, l + w, t + h * 0.5], [l + w * 0.5, t, l + w * 0.5, t + h], [l + 4, t + 4, l + w * 0.5, t + h * 0.5], [l + w - 4, t + 4, l + w * 0.5, t + h * 0.5]], 2.2, col);

export function drawFairyLanternGarland(ctx, x1, x2, y, sag, n, ng) {
  const mx = (x1 + x2) * 0.5; ctx.save(); configureInkStroke(ctx, 1.4); ctx.beginPath(); ctx.moveTo(x1, y); ctx.quadraticCurveTo(mx, y + sag * 1.8, x2, y); ctx.stroke();
  for (let i = 1; i < n; i += 1) {
    const f = i / n; const iv = 1 - f; const bx = iv * iv * x1 + 2 * iv * f * mx + f * f * x2; const by = iv * iv * y + 2 * iv * f * (y + sag * 1.8) + f * f * y + 3;
    if (ng) { drawRadialLanternGlow(ctx, bx, by, 13, 'rgba(255,212,98,.85)'); drawInkedCircle(ctx, bx, by, 3.2, '#fff5bd', 1.1, '#a66d14'); } else drawInkedCircle(ctx, bx, by, 2.6, '#f7e7ba', 1.1);
  }
  ctx.restore();
}

export function drawWindowFlowerbox(ctx, cx, sy, w, ng) {
  const hw = w * 0.5; drawInkedRect(ctx, cx - hw, sy, w, 6, ng ? '#593630' : '#a8593b', null, 1.3);
  for (let ox = -hw + 4; ox <= hw - 4; ox += 6) { drawInkedCircle(ctx, cx + ox, sy - 1, 3.4, ng ? '#214d3e' : '#4e9c49', 1); drawInkedCircle(ctx, cx + ox, sy - 3, 2, ox % 4 ? (ng ? '#d6a43e' : '#ffd552') : (ng ? '#b54c68' : '#f05b6d'), 0.7); }
}
