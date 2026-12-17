import { createInkPen, drawScallopedAwning } from '../art/storybook-ink-painter.js';

export function drawAwningProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; const w = p.width || 62; const h = p.height || 18; ctx.save();
  if (k === 'tilted') { ctx.translate(p.anchorX, p.anchorY); ctx.rotate(0.14); ctx.translate(-p.anchorX, -p.anchorY); }
  drawScallopedAwning(ctx, p.anchorX - w * 0.5, p.anchorY - h * 0.5, w, h, k === 'recolor' ? pal.awningAlt : (p.primaryColor || pal.awningA), p.stripeColor || pal.awningB, k === 'pattern' ? 'checkered' : 'striped'); ctx.restore();
}

export function drawShopSignProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); const w = p.width || 38; const h = p.height || 20; const gl = k === 'sign-glow';
  ctx.save(); ctx.translate(p.anchorX, p.anchorY);
  pen.segs([[-w * 0.5 - 6, -h * 0.5 - 4, w * 0.5 + 4, -h * 0.5 - 4], [-w * 0.3, -h * 0.5 - 4, -w * 0.3, -h * 0.5], [w * 0.3, -h * 0.5 - 4, w * 0.3, -h * 0.5]], 2);
  if (k === 'tilted') ctx.rotate(0.22); if (k === 'flipped') ctx.scale(-1, 1);
  if (ng) pen.glow(0, 0, w * 0.95, gl ? 'rgba(84,240,178,.84)' : 'rgba(255,206,94,.84)');
  pen.rect(-w * 0.5, -h * 0.5, w, h, pen.tone(gl ? '#27a37e' : '#f5be4f', k === 'recolor' ? '#2e7d78' : (p.dayFill || '#f7e7c1')), 1.9);
  const ink = ng && gl ? '#0e2920' : '#1b1411';
  if ((p.emblem || 'clock') === 'clock') { pen.circ(0, 0, 6.5, '#fff9e6', 1.4, ink); pen.segs([[0, 0, 0, -4], [0, 0, 4, 1]], 1.4, ink); }
  else if (p.emblem === 'cup') pen.rect(-5, -4, 10, 8, '#c9493b', 1.4);
  else if (p.emblem === 'fish') { pen.poly([[-7, 0], [1, -5], [6, 0], [1, 5]], '#2e6f9c', 1.3); pen.poly([[-7, 0], [-11, -4], [-11, 4]], '#2e6f9c', 1.3); }
  else pen.poly([[0, -6], [6, 0], [0, 6], [-6, 0]], '#c9493b', 1.4);
  ctx.restore();
}
