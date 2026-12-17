import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawBoatProp(ctx, p, pal, ng, m) {
  const k = m?.kindId; if (k === 'missing') return;
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX + (k === 'moved' ? 22 : 0), p.anchorY);
  if (k === 'flipped') ctx.scale(-1, 1);
  pen.poly([[-26, -2], [26, -2], [18, 9], [-18, 9]], k === 'recolor' ? pen.tone('#2a6b6e', '#2a9c91') : pen.tone('#6e353d', p.hullColor || '#bd4637'), 1.9);
  pen.rect(-18, 1, 36, 3, pen.tone('#c99b44', '#f2c864'), 1.1);
  if (p.hasSail !== false) { pen.segs([[0, -2, 0, -34]], 2); pen.poly([[1, -32], [20, -8], [1, -6]], pen.tone('#828aa6', '#fbf4e2'), 1.7); if (k === 'pattern') { pen.poly([[1, -24], [15, -13], [1, -10]], '#d63b32', 1.4); pen.poly([[1, -17], [9, -12], [1, -10]], '#f5c654', 0); } }
  if (ng) {
    pen.glow(-14, -7, 16, 'rgba(255,208,96,.85)'); pen.circ(-14, -7, 3.6, '#fff4ba', 1.2);
    ctx.fillStyle = k === 'reflection' ? 'rgba(90,232,186,.82)' : 'rgba(255,206,94,.8)';
    for (let r = 0; r < 4; r += 1) { const sw = 24 - r * 4; ctx.fillRect(-14 - sw * 0.5 + (r % 2) * 3, 13 + r * 5, sw, 2.6); }
  }
  ctx.restore();
}

export function drawWaterReflectionProp(ctx, p, pal, ng, m) {
  if (!ng) return;
  const pen = createInkPen(ctx, true); const cy = m?.kindId === 'reflection';
  ctx.save(); ctx.translate(p.anchorX, p.anchorY); pen.glow(0, 8, 30, cy ? 'rgba(84,240,198,.44)' : 'rgba(255,196,82,.44)');
  for (let r = 0; r < 5; r += 1) { const sw = 34 - r * 5; const sh = r % 2 ? 3 : -3; ctx.fillStyle = cy ? 'rgba(84,240,198,.86)' : 'rgba(255,196,82,.86)'; ctx.fillRect(-sw * 0.5 + sh, r * 6 - 10, sw, 3.2); ctx.fillStyle = cy ? '#b5ffea' : '#fff2b0'; ctx.fillRect(-sw * 0.25 + sh, r * 6 - 9.5, sw * 0.5, 1.6); }
  ctx.restore();
}

export function drawStoneBridgeArch(ctx, cx, wy, sp, ah, pal, ng) {
  const pen = createInkPen(ctx, ng); const hw = sp * 0.5;
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx - hw, wy + 6); ctx.lineTo(cx - hw, wy - ah); ctx.quadraticCurveTo(cx, wy - ah - 16, cx + hw, wy - ah);
  ctx.lineTo(cx + hw, wy + 6); ctx.lineTo(cx + hw * 0.62, wy + 6); ctx.arc(cx, wy + 6, hw * 0.62, 0, Math.PI, true); ctx.closePath();
  ctx.fillStyle = pen.tone('#565d78', '#dfd2b8'); ctx.fill(); pen.stroke(2); ctx.stroke(); ctx.restore();
}
