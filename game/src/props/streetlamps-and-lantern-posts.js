import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawStreetlampProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); const h = p.height || 58; const lit = ng && k !== 'lamp-out';
  ctx.save(); ctx.translate(p.anchorX + (k === 'moved' ? 20 : 0), p.anchorY); if (k === 'tilted') ctx.rotate(0.22);
  if (lit) { pen.glow(0, -h + 8, 42, pal.lanternGlow || 'rgba(255,212,102,.88)'); pen.glow(0, 8, 28, 'rgba(255,206,100,.32)'); }
  const ir = k === 'recolor' ? '#2e6b66' : '#293040';
  pen.rect(-4.5, -10, 9, 14, ir); pen.rect(-2.2, -h + 14, 4.4, h - 24, ir, 1.6); pen.segs([[-9, -h + 20, 9, -h + 20]], 2);
  pen.poly([[-7, -h + 14], [-9, -h + 3], [9, -h + 3], [7, -h + 14]], lit ? '#fff4b8' : pen.tone('#2b334d', '#d4ebf7'));
  pen.poly([[-11, -h + 3], [0, -h - 6], [11, -h + 3]], ir, 1.9); pen.circ(0, -h - 7, 2.2, '#f2c864', 1.2); ctx.restore();
}
