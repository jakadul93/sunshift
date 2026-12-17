import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawTreeProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX, p.anchorY);
  if (k === 'resized') ctx.scale(0.68, 0.68); if (k === 'tilted') ctx.rotate(0.18);
  const rc = k === 'recolor'; const lf = rc ? pen.tone('#6e3d42', '#d96f36') : pal.foliageLight; const dk = rc ? pen.tone('#472530', '#9e4422') : pal.foliageShade;
  if (p.treeShape === 'pine') { pen.rect(-4, -14, 8, 16, pen.tone('#3d2f33', '#734b30'), 1.7); for (const [w, y1, y2, c] of [[20, -10, -36, dk], [17, -24, -48, lf], [12, -37, -56, lf]]) pen.poly([[-w, y1], [0, y2], [w, y1]], c); }
  else { pen.rect(-5, -22, 10, 24, pen.tone('#3d2f33', '#734b30')); pen.circ(-12, -30, 13, dk); pen.circ(12, -30, 13, dk); pen.circ(0, -40, 15, lf); pen.circ(-8, -36, 9, lf, 0); }
  if (ng && (p.defaultFireflies ? k !== 'fireflies' : k === 'fireflies')) for (const [x, y] of [[-18, -42], [16, -48], [-10, -24], [20, -28], [2, -56], [-22, -26], [10, -36]]) { pen.glow(x, y, 10, 'rgba(255,244,128,.92)'); pen.circ(x, y, 2.2, '#fffce0', 0.8, '#b38912'); }
  ctx.restore();
}

export function drawExtraBushOrBirdProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (p.defaultHidden ? k !== 'extra' : k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX, p.anchorY);
  if (p.extraType === 'bird') { const c = pen.tone('#7a87ad', '#f7f3e6'); pen.circ(0, -5, 6, c, 1.6); pen.circ(5, -9, 3.8, c, 1.5); pen.poly([[8, -9], [13, -7.5], [8, -6]], '#e6982e', 1.2); pen.poly([[-5, -5], [-12, -9], [-9, -2]], pen.tone('#4f5a7a', '#8da3b8'), 1.3); }
  else { pen.circ(-7, -4, 8, pal.foliageShade, 1.6); pen.circ(7, -4, 8, pal.foliageShade, 1.6); pen.circ(0, -9, 9.5, pal.foliageLight, 1.6); }
  ctx.restore();
}
