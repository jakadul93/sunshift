import { createInkPen } from '../art/storybook-ink-painter.js';

export function paintSkyAndHills(ctx, w, h, pal, ng, sky = {}) {
  const pen = createInkPen(ctx, ng);
  const g = ctx.createLinearGradient(0, 0, 0, h * 0.68); g.addColorStop(0, pal.skyTop); g.addColorStop(0.58, pal.skyMid); g.addColorStop(1, pal.skyHorizon);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  if (!ng) {
    const sx = sky.sunX ?? 80; const sy = sky.sunY ?? 52; ctx.fillStyle = 'rgba(255,246,198,.14)';
    for (let i = 0; i < 8; i += 1) { const a = (Math.PI * 2 * i) / 8 + 0.18; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a - 0.12) * 140, sy + Math.sin(a - 0.12) * 140); ctx.lineTo(sx + Math.cos(a + 0.12) * 140, sy + Math.sin(a + 0.12) * 140); ctx.fill(); }
    pen.glow(sx, sy, 72, 'rgba(255,241,176,.78)'); pen.circ(sx, sy, 21, '#ffe582', 2, '#c27f1d'); pen.circ(sx - 3, sy - 3, 14, '#fff6c7', 0);
    for (const c of (sky.clouds || [[74, 64, 0.94], [204, 44, 0.82], [356, 66, 0.92]])) drawStorybookCloud(ctx, ...c, '#fffaf0', '#e3d8c5');
  } else {
    pen.glow(w * 0.72, 64, 155, 'rgba(96,136,232,.30)'); pen.glow(w * 0.34, 156, 170, 'rgba(214,132,78,.16)'); const sd = sky.starSeed || 421;
    for (let i = 0; i < 54; i += 1) { ctx.fillStyle = i % 3 ? '#dce8ff' : '#fff6cc'; ctx.beginPath(); ctx.arc(12 + (((i * 137 + sd * 31) % 997) / 997) * (w - 24), 8 + (((i * 251 + sd * 19) % 991) / 991) * h * 0.38, i % 6 ? 1.2 : 2.3, 0, 6.29); ctx.fill(); }
    for (const c of (sky.clouds || [[90, 66, 0.88], [344, 74, 0.8]])) drawStorybookCloud(ctx, ...c, '#2d417a', '#1b2850');
  }
  const hy = sky.horizonY ?? 224;
  paintRollingHillBand(ctx, w, hy - 22, 34, pal.hillFar, sky.hillOffset || 0);
  paintSkyline(ctx, w, hy - 4, ng, sky.starSeed || 91);
  paintRollingHillBand(ctx, w, hy, 22, pal.hillNear, (sky.hillOffset || 0) + 1.4);
}

function paintSkyline(ctx, w, by, ng, sd) {
  ctx.save(); ctx.fillStyle = ng ? '#152042' : 'rgba(96,122,148,.55)';
  for (let cx = 8, st = 0; cx < w - 12; st += 1) {
    const hs = ((st * 89 + sd * 17) % 100) / 100; const bw = 16 + Math.floor(hs * 22); const bh = 22 + Math.floor(((hs * 7) % 1) * 34);
    ctx.fillRect(cx, by - bh, bw, bh + 14);
    if (st % 3 === 0) { ctx.beginPath(); ctx.moveTo(cx, by - bh); ctx.lineTo(cx + bw * 0.5, by - bh - 18); ctx.lineTo(cx + bw, by - bh); ctx.fill(); }
    if (ng && bh > 28) { ctx.fillStyle = 'rgba(255,220,118,.72)'; ctx.fillRect(cx + 4, by - bh + 7, 3, 4); ctx.fillRect(cx + bw - 8, by - bh + 14, 3, 4); ctx.fillStyle = '#152042'; }
    cx += bw + 6;
  }
  ctx.restore();
}

export function drawStorybookCloud(ctx, cx, cy, sc, lt, sh) {
  const pen = createInkPen(ctx, false); ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
  ctx.beginPath(); ctx.moveTo(-34, 8); ctx.bezierCurveTo(-38, -6, -24, -14, -14, -10); ctx.bezierCurveTo(-8, -24, 14, -24, 18, -10); ctx.bezierCurveTo(32, -12, 40, 0, 32, 8); ctx.closePath();
  ctx.fillStyle = lt; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = sh; ctx.fillRect(-40, 2, 80, 10); ctx.restore(); pen.stroke(1.8); ctx.stroke(); ctx.restore();
}

export function paintRollingHillBand(ctx, w, by, amp, f, sh) {
  const pen = createInkPen(ctx, false); ctx.beginPath(); ctx.moveTo(-4, by + 120);
  for (let x = -4; x <= w + 8; x += 24) ctx.lineTo(x, by - Math.abs(Math.sin(x * 0.015 + sh) * amp * 0.55 + Math.cos(x * 0.008 - sh) * amp * 0.45));
  ctx.lineTo(w + 8, by + 120); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); pen.stroke(1.8); ctx.stroke();
}

export function drawMoonProp(ctx, p, pal, ng, m) {
  if (!ng) return;
  const pen = createInkPen(ctx, true); const cx = p.anchorX; const cy = p.anchorY; const r = p.radius || 17;
  pen.glow(cx, cy, r * 2.5, 'rgba(255,244,184,.48)');
  if (m?.kindId === 'moon-phase') { pen.circ(cx, cy, r, '#fff1b5', 2, '#1a1524'); for (const [dx, dy, cr] of [[-4, -3, 4.2], [5, 4, 3], [2, -6, 2.2]]) pen.circ(cx + dx, cy + dy, cr, '#e6cf84', 1, '#9c8646'); }
  else { ctx.beginPath(); ctx.arc(cx, cy, r, 0.35, Math.PI * 1.65); ctx.arc(cx + r * 0.46, cy - 2, r * 0.82, Math.PI * 1.45, 0.55, true); ctx.closePath(); ctx.fillStyle = '#fff2b8'; ctx.fill(); pen.stroke(2, '#1a1524'); ctx.stroke(); }
}

export function drawConstellationProp(ctx, p, pal, ng, m) {
  if (!ng) return;
  const pen = createInkPen(ctx, true); const base = p.stars || [[-22, 6], [-8, -12], [8, -5], [22, -16], [14, 10]];
  const stars = m?.kindId === 'constellation' ? [...base, [-2, 16], [28, 4]] : base;
  ctx.save(); ctx.translate(p.anchorX, p.anchorY); ctx.strokeStyle = 'rgba(182,212,255,.65)'; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]); ctx.beginPath();
  stars.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.setLineDash([]);
  stars.forEach(([x, y], i) => { const s = i === 1 || i === 3 || i >= base.length ? 4.4 : 3.2; const k = s * 0.34; pen.glow(x, y, 10, 'rgba(255,248,198,.7)'); pen.poly([[x, y - s], [x + k, y - k], [x + s, y], [x + k, y + k], [x, y + s], [x - k, y + k], [x - s, y], [x - k, y - k]], '#fff9d6', 1.1); });
  ctx.restore();
}
