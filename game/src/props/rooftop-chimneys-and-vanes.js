import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawChimneyProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX, p.anchorY); if (k === 'tilted') ctx.rotate(0.24);
  pen.rect(-9, -12, 18, 28, pen.tone('#5c4054', '#b85c44'), 1.9, pen.tone('rgba(15,12,24,.3)', 'rgba(66,24,14,.2)'));
  pen.rect(-12, -16, 24, 5, pen.tone('#4a4e6b', '#d6c3a3'));
  const n = k === 'count' ? 1 : (p.pots || 2);
  for (let i = 0; i < n; i += 1) pen.rect(n === 1 ? -3 : -7 + i * 9, -23, 6, 7, pen.tone('#6e5059', '#c97856'), 1.5);
  for (const [x, y, r] of [[4, -31, 6], [11, -40, 8], [20, -49, 6.5]]) pen.circ(x, y, r, pen.tone('rgba(145,168,214,.45)', 'rgba(255,252,245,.85)'), 1.3, pen.tone('#44537a', '#80766c'));
  if (ng && k === 'chimney-sparks') for (const [x, y, r] of [[-2, -26, 2.8], [6, -34, 3.2], [14, -43, 2.7], [1, -42, 2.4], [18, -32, 2.6], [10, -52, 2.9]]) { pen.glow(x, y, 9, 'rgba(255,168,66,.85)'); pen.circ(x, y, r, '#ffe278', 0.9, '#b83d14'); }
  if (k === 'extra') { pen.circ(-11, -21, 4.5, pen.tone('#242236', '#3d332d'), 1.4); pen.poly([[-15, -24], [-13, -29], [-11, -24]], pen.tone('#242236', '#3d332d'), 1.2); }
  ctx.restore();
}

export function drawWeathervaneProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX, p.anchorY); if (k === 'tilted') ctx.rotate(-0.28); if (k === 'flipped') ctx.scale(-1, 1);
  const mt = k === 'recolor' ? pen.tone('#5dc4b8', '#2d9c92') : pen.tone('#e8c468', '#e0a636');
  pen.segs([[0, 18, 0, -14], [-16, -6, 16, -6]], 2.2); pen.poly([[16, -6], [9, -11], [9, -1]], mt, 1.7); pen.poly([[-16, -6], [-11, -10], [-7, -6], [-11, -2]], mt, 1.5);
  pen.circ(-2, -13, 6.2, mt); pen.poly([[3, -15], [10, -13], [3, -10]], '#d9483b', 1.4); pen.poly([[-8, -14], [-15, -20], [-11, -10]], mt, 1.5); ctx.restore();
}
