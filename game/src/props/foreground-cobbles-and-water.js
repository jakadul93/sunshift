import { createInkPen } from '../art/storybook-ink-painter.js';

export function paintGroundAndWater(ctx, w, h, pal, ng, gr = {}) {
  const pen = createInkPen(ctx, ng); const gy = gr.groundY ?? 298; const hw = Boolean(gr.hasWater); const wy = gr.waterY ?? 328;
  const rg = ctx.createLinearGradient(0, gy, 0, h); rg.addColorStop(0, pal.groundTop); rg.addColorStop(1, pal.groundDeep);
  ctx.fillStyle = rg; ctx.fillRect(0, gy, w, h - gy);
  pen.rect(-2, gy, w + 4, 12, pen.tone('#3c435e', '#dfd2ba'), 1.5);
  ctx.fillStyle = pen.tone('rgba(8,12,26,.42)', 'rgba(64,42,24,.18)'); ctx.fillRect(0, gy + 12, w, 12); pen.segs([[0, gy, w, gy]], 2.2);
  if (ng) for (const px of [92, 240, 380]) pen.glow(px, gy + 36, 62, 'rgba(255,196,94,.16)');
  else pen.glow(w * 0.28, gy + 24, 120, 'rgba(255,244,200,.24)');
  const lim = hw ? wy : h;
  if (gr.surfaceType === 'planks') { const s = []; for (let x = 0; x < w; x += 18) s.push([x, gy + 12, x - 10, lim]); pen.segs(s, 1.4, pen.tone('rgba(15,16,28,.45)', 'rgba(56,36,18,.35)')); }
  else { ctx.strokeStyle = pen.tone('rgba(14,18,34,.42)', 'rgba(66,48,34,.24)'); ctx.lineWidth = 1.2; for (let y = gy + 16; y < lim; y += 12) for (let x = -10 + ((y / 12) % 2) * 11; x < w + 10; x += 24) ctx.strokeRect(x, y, 20, 8); }
  if (hw) {
    pen.rect(-2, wy - 6, w + 4, 8, pen.tone('#4d536e', '#dfd2b8'));
    const wg = ctx.createLinearGradient(0, wy, 0, h); wg.addColorStop(0, pal.waterTop); wg.addColorStop(1, pen.tone('#0a162e', '#1f5c7a'));
    ctx.fillStyle = wg; ctx.fillRect(0, wy, w, h - wy); ctx.strokeStyle = pen.tone('rgba(146,186,255,.28)', 'rgba(255,252,240,.44)'); ctx.lineWidth = 1.6;
    for (let r = 0; r < 5; r += 1) { const y = wy + 10 + r * 10; for (let x = 16 + (r % 2) * 28; x < w - 24; x += 64) { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 12, y - 3, x + 24, y); ctx.stroke(); } }
  }
}
