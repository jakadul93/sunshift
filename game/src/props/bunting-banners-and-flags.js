import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawBuntingProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); const sp = p.span || 88; const b = p.flagCount || 5;
  const n = k === 'count' ? Math.max(2, b - 2) : k === 'extra' ? b + 2 : b;
  const sx = p.anchorX - sp * 0.5; const ex = p.anchorX + sp * 0.5; const by = p.anchorY - 6; const sg = p.sag || 14;
  ctx.save(); pen.stroke(1.7, pen.tone('#1c1d2b', '#1b1411')); ctx.beginPath(); ctx.moveTo(sx, by); ctx.quadraticCurveTo(p.anchorX, by + sg * 1.6, ex, by); ctx.stroke();
  const rc = k === 'recolor'; const cs = ng ? (rc ? ['#2d756e', '#a89448', '#3c5399'] : ['#8f363c', '#b38b39', '#35568a']) : (rc ? ['#2d9688', '#f2d06b', '#4d6dc7'] : ['#d9463e', '#f5c249', '#3b7bb8']);
  for (let i = 0; i < n; i += 1) { const f = (i + 0.5) / n; const iv = 1 - f; const x = iv * iv * sx + 2 * iv * f * p.anchorX + f * f * ex; const y = iv * iv * by + 2 * iv * f * (by + sg * 1.6) + f * f * by; pen.poly([[x - 4.8, y], [x + 4.8, y], [x, y + 12]], cs[i % 3], 1.4); }
  ctx.restore();
}

export function drawTowerFlagProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX, p.anchorY);
  if (k === 'flipped') ctx.scale(-1, 1); if (k === 'resized') ctx.scale(1.38, 1.38);
  pen.segs([[0, 14, 0, -14]], 2); pen.poly([[0, -14], [22, -9], [16, -4], [22, 1], [0, 1]], k === 'recolor' ? pen.tone('#2b8a82', '#26a396') : pen.tone('#a33d45', p.color || '#d9453c'), 1.7); ctx.restore();
}
