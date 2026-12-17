import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawTownsfolkProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX + (k === 'moved' ? 20 : 0), p.anchorY);
  if (k === 'resized') ctx.scale(1.3, 1.3); if (k === 'flipped') ctx.scale(-1, 1);
  ctx.fillStyle = pen.tone('rgba(8,12,26,.45)', 'rgba(56,38,22,.28)'); ctx.beginPath(); ctx.ellipse(0, 5, 11, 3.8, 0, 0, Math.PI * 2); ctx.fill();
  if (k === 'swapped' || p.role === 'cat') {
    const c = k === 'recolor' ? pen.tone('#7d563c', '#db833b') : pen.tone('#242538', '#3a3330');
    pen.circ(0, -7, 7, c, 1.7); pen.circ(5, -14, 5, c, 1.7); pen.poly([[2, -17], [3, -23], [6, -18]], c, 1.4); pen.poly([[6, -18], [9, -23], [10, -17]], c, 1.4);
    pen.stroke(2.2, c); ctx.beginPath(); ctx.moveTo(-6, -6); ctx.quadraticCurveTo(-15, -14, -10, -21); ctx.stroke(); pen.circ(6.5, -14.5, 1.2, '#ffe169', 0); ctx.restore(); return;
  }
  const ct = k === 'recolor' ? pen.tone('#2c7572', '#2a9c8f') : pen.tone('#6e3440', p.coatColor || '#c9493b');
  const ht = pen.tone('#28314a', p.hatColor || '#324869');
  pen.segs([[-3.5, -6, -4.5, 4], [3.5, -6, 5, 4]], 2.4); pen.poly([[-7.5, -21], [7.5, -21], [9.5, -5], [-9.5, -5]], ct);
  pen.rect(-4, -18, 8, 12, pen.tone('#9ea6bf', '#fbf4e2'), 1.2); pen.circ(0, -27, 6.5, pen.tone('#c49d84', '#f7d1b2'), 1.7);
  pen.circ(2.2, -27.5, 1.1, '#1b1411', 0); pen.circ(-1.6, -27.5, 1.1, '#1b1411', 0); pen.circ(3.6, -25.6, 1.4, 'rgba(224,98,92,.55)', 0);
  if (p.role === 'baker') { pen.circ(-3.5, -34.5, 4.6, '#fbf7ec', 1.5); pen.circ(3.5, -34.5, 4.6, '#fbf7ec', 1.5); pen.rect(-6.5, -33.5, 13, 4, '#fbf7ec', 1.4); }
  else { pen.rect(-9.5, -32, 19, 3, ht, 1.5); pen.rect(-6, -39, 12, 7, ht, 1.5); }
  if (ng) { pen.glow(10, -14, 18, 'rgba(255,214,98,.78)'); pen.rect(7, -18, 6, 8, '#fff2b0', 1.3); } else pen.rect(6, -18, 8, 6, '#d9a438', 1.4);
  ctx.restore();
}
