import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawBarrelClusterProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX + (k === 'moved' ? 22 : 0), p.anchorY);
  if (k === 'resized') ctx.scale(1.34, 1.34); if (k === 'tilted') ctx.rotate(-0.24);
  if (k === 'swapped') { pen.rect(-13, -18, 26, 20, pen.tone('#594b3e', '#c79658')); pen.segs([[-13, -18, 13, 2], [13, -18, -13, 2]], 1.5); return ctx.restore(); }
  const wd = pen.tone('#5c4138', '#a8693b'); const hp = pen.tone('#343c52', '#464d59'); const n = k === 'count' ? 1 : (p.count || 2);
  for (let i = 0; i < n; i += 1) { const ox = n === 1 ? 0 : (i ? 9 : -9); pen.rect(ox - 8, -19, 16, 21, wd, 1.8, 'rgba(24,14,10,.2)'); pen.rect(ox - 8.5, -14, 17, 3, hp, 1.2); pen.rect(ox - 8.5, -5, 17, 3, hp, 1.2); }
  ctx.restore();
}

export function drawFlowerpotOrCageProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX + (k === 'moved' ? -20 : 0), p.anchorY);
  if (k === 'resized') ctx.scale(1.36, 1.36); if (k === 'tilted') ctx.rotate(0.24);
  if (k === 'swapped') {
    ctx.beginPath(); ctx.arc(0, -11, 10, Math.PI, 0); ctx.lineTo(10, 2); ctx.lineTo(-10, 2); ctx.closePath();
    ctx.fillStyle = pen.tone('rgba(65,78,118,.55)', 'rgba(220,242,250,.65)'); ctx.fill(); pen.stroke(1.8); ctx.stroke();
    pen.circ(0, -6, 3.6, '#f2c249', 1.2); pen.rect(-11, 1, 22, 4, pen.tone('#827147', '#d6a944'), 1.5); return ctx.restore();
  }
  const pot = pen.tone('#6e3d36', '#c9623e'); const bl = k === 'recolor' ? pen.tone('#56a8d6', '#3ea3e6') : pen.tone('#c44d69', '#eb576d');
  pen.poly([[-9, -6], [9, -6], [6, 5], [-6, 5]], pot, 1.7); pen.rect(-11, -10, 22, 4, pot, 1.6);
  for (const [x, y, r, c] of [[-6, -15, 5.5, pen.tone('#265242', '#4e9649')], [6, -15, 5.5, pen.tone('#265242', '#4e9649')], [0, -19, 6.2, pen.tone('#2e634c', '#63ad56')], [-4, -17, 3.4, bl], [4, -19, 3.4, bl], [1, -13, 3, '#ffd452']]) pen.circ(x, y, r, c, 1.3);
  ctx.restore();
}

export function drawStoneFountainOrBench(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX + (k === 'moved' ? 20 : 0), p.anchorY);
  if (p.subType === 'bench') {
    const sl = k === 'recolor' ? pen.tone('#2c6966', '#2e9c92') : pen.tone('#5e433a', '#a8673e');
    pen.rect(-20, -14, 40, 5, sl, 1.6); pen.rect(-20, -7, 40, 5, sl, 1.6); pen.rect(-16, -2, 4, 9, '#2b3040', 1.5); pen.rect(12, -2, 4, 9, '#2b3040', 1.5);
  } else {
    const st = pen.tone('#5c6582', '#dfd5c3');
    pen.rect(-24, -4, 48, 10, st); pen.rect(-20, -8, 40, 5, pen.tone('#244b7a', '#5cb8de'), 1.4); pen.rect(-5, -24, 10, 18, st, 1.7); pen.poly([[-14, -22], [14, -22], [8, -16], [-8, -16]], st, 1.6);
    pen.stroke(1.8, pen.tone('#82c8f5', '#e6f8ff')); ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(-11, -34, -14, -10); ctx.moveTo(0, -24); ctx.quadraticCurveTo(11, -34, 14, -10); ctx.stroke();
  }
  ctx.restore();
}
