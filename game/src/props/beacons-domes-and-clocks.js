import { createInkPen } from '../art/storybook-ink-painter.js';

export function drawClockFaceProp(ctx, p, pal, ng, m) {
  const pen = createInkPen(ctx, ng); const k = m?.kindId;
  const r = (p.radius || 18) * (k === 'resized' ? 1.28 : 1); const cy = k === 'sign-glow'; const fl = k === 'flipped';
  ctx.save(); ctx.translate(p.anchorX, p.anchorY);
  if (ng) pen.glow(0, 0, r * 1.9, cy ? 'rgba(116,232,255,.72)' : 'rgba(255,214,102,.72)');
  pen.circ(0, 0, r + 3, k === 'recolor' ? '#2e8c82' : '#d9a438', 2); pen.circ(0, 0, r, pen.tone(cy ? '#c7f6ff' : '#fff0b3', '#fffaf0'));
  const t = []; for (let i = 0; i < 12; i += 1) { const a = (i * Math.PI) / 6; t.push([Math.cos(a) * (r - 4), Math.sin(a) * (r - 4), Math.cos(a) * (r - 1.5), Math.sin(a) * (r - 1.5)]); }
  pen.segs(t, 1.4); pen.segs([[0, 0, fl ? -r * 0.56 : r * 0.52, -r * 0.25], [0, 0, fl ? r * 0.28 : -r * 0.16, -r * 0.66]], 2.2);
  pen.circ(0, 0, 2.4, '#c9433a', 1.1); ctx.restore();
}

export function drawBeaconBeamProp(ctx, p, pal, ng, m) {
  const pen = createInkPen(ctx, ng); ctx.save(); ctx.translate(p.anchorX, p.anchorY);
  pen.rect(-11, -10, 22, 18, pen.tone('#fff3ba', '#c9e6f5')); pen.poly([[-14, -10], [0, -22], [14, -10]], pen.tone('#4d2838', '#c94338'), 1.9);
  if (ng) { pen.glow(0, 0, 36, 'rgba(255,232,128,.92)'); const d = m?.kindId === 'beacon-beam' ? -1 : 1; const g = ctx.createLinearGradient(0, 0, d * 150, -28); g.addColorStop(0, 'rgba(255,244,174,.72)'); g.addColorStop(1, 'rgba(255,244,174,0)'); pen.poly([[0, -4], [d * 152, -44], [d * 152, 22], [0, 4]], g, 0); }
  ctx.restore();
}

export function drawWindmillSailsProp(ctx, p, pal, ng, m) {
  const pen = createInkPen(ctx, ng); const k = m?.kindId; ctx.save(); ctx.translate(p.anchorX, p.anchorY); ctx.rotate(k === 'tilted' ? 0.42 : 0.08);
  const n = k === 'count' ? 3 : 4; const cl = k === 'recolor' ? pen.tone('#7a3542', '#d44c3f') : pen.tone('#828ca8', '#fbf2dc');
  for (let i = 0; i < n; i += 1) { ctx.save(); ctx.rotate((Math.PI * 2 * i) / n); pen.segs([[0, 0, 0, -42]], 2.2); pen.rect(2, -40, 12, 30, cl, 1.5); ctx.restore(); }
  pen.circ(0, 0, 5.5, '#d9a438'); ctx.restore();
}
