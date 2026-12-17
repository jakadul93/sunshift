import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawEquinoxWindowProp(ctx, prop, pal, night, mut) {
  const pen = createInkPen(ctx, night); const k = mut?.kindId;
  const w = prop.width || 24; const h = prop.height || 30; const l = prop.anchorX - w * 0.5; const t = prop.anchorY - h * 0.5;
  const sh = k === 'recolor' ? pen.tone('#6e3438', '#c9493b') : pen.tone('#3e4663', prop.shutterColor || '#4d6f8a');
  const lit = prop.defaultLit !== false ? k !== 'window-lit' : k === 'window-lit';
  pen.rect(l - 7, t, 7, h, sh, 1.6); pen.rect(l + w, t, 7, h, sh, 1.6);
  if (night && lit) pen.glow(prop.anchorX, prop.anchorY, w * 1.45, 'rgba(255,210,96,.52)');
  pen.rect(l, t, w, h, pen.tone(lit ? pal.windowLit : pal.windowDark, '#5a8eb3'), 2);
  if (!night) pen.poly([[l + 3, t + h - 6], [l + w - 5, t + 3], [l + w - 2, t + 6], [l + 6, t + h - 3]], 'rgba(255,252,240,.4)', 0);
  else if (lit) { ctx.fillStyle = pal.windowLitCore; ctx.fillRect(l + 3, t + 3, w - 6, h - 6); const s = k === 'silhouette' ? (prop.altSilhouette || 'hourglass') : prop.silhouette; if (s && s !== 'none') drawWindowSilhouette(ctx, prop.anchorX, t + h - 2, s); }
  const cols = k === 'count' ? 3 : 2; const bars = [[l, t + h * 0.5, l + w, t + h * 0.5]];
  for (let c = 1; c < cols; c += 1) bars.push([l + (w * c) / cols, t, l + (w * c) / cols, t + h]);
  pen.segs(bars, 1.5); pen.rect(l - 4, t + h, w + 8, 5, pen.tone('#4d5473', '#e6d2aa'), 1.6);
}

export function drawWindowSilhouette(ctx, cx, sy, tp) {
  const pen = createInkPen(ctx, true); const ik = '#241b2e'; ctx.save(); ctx.fillStyle = ik;
  if (tp === 'cat') { pen.circ(cx, sy - 7, 5.5, ik, 0); pen.circ(cx, sy - 14, 4.2, ik, 0); pen.poly([[cx - 4, sy - 16], [cx - 2, sy - 21], [cx, sy - 17]], ik, 0); pen.poly([[cx + 4, sy - 16], [cx + 2, sy - 21], [cx, sy - 17]], ik, 0); pen.stroke(2.2, ik); ctx.beginPath(); ctx.moveTo(cx + 4, sy - 4); ctx.quadraticCurveTo(cx + 10, sy - 9, cx + 7, sy - 14); ctx.stroke(); }
  else if (tp === 'hourglass') pen.poly([[cx - 6, sy - 19], [cx + 6, sy - 19], [cx + 1, sy - 10], [cx + 6, sy - 2], [cx - 6, sy - 2], [cx - 1, sy - 10]], ik, 0);
  else if (tp === 'owl') { pen.circ(cx, sy - 9, 6.2, ik, 0); pen.circ(cx, sy - 15, 4.4, ik, 0); pen.circ(cx - 1.8, sy - 15, 1.3, '#ffe47a', 0); pen.circ(cx + 1.8, sy - 15, 1.3, '#ffe47a', 0); }
  else if (tp === 'plant') { ctx.fillRect(cx - 4, sy - 7, 8, 7); for (const p of [[[cx, sy - 7], [cx - 8, sy - 15], [cx - 2, sy - 14]], [[cx, sy - 7], [cx + 8, sy - 16], [cx + 2, sy - 14]], [[cx, sy - 7], [cx, sy - 20], [cx + 3, sy - 13]]]) pen.poly(p, ik, 0); }
  else if (tp === 'books') { ctx.fillRect(cx - 7, sy - 14, 4, 14); ctx.fillRect(cx - 2, sy - 18, 4, 18); ctx.fillRect(cx + 3, sy - 11, 4, 11); }
  ctx.restore();
}
