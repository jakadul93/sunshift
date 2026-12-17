import { BRASS_CHROME_TOKENS as TOK, drawBadgePill, drawHudText } from '../palette/brass-chrome-palettes.js';
import { ECLIPSE_CORRIDOR_HALF_WIDTH as EC_W } from '../sundial/day-night-terminator-state.js';

export function drawDuskRibbonOverlay(ctx, ox, oy, pw, ph, sd, rawL, rawR, mir, inv) {
  ctx.save(); ctx.translate(ox, oy); ctx.beginPath(); ctx.rect(0, 0, pw, ph); ctx.clip();
  if (sd.wingModeId === 'four-watch-split') { ctx.strokeStyle = TOK.goldBright; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(pw * 0.5, 0); ctx.lineTo(pw * 0.5, ph); ctx.moveTo(0, ph * 0.5); ctx.lineTo(pw, ph * 0.5); ctx.stroke(); return ctx.restore(); }
  let ly = mir ? rawR : rawL, ry = mir ? rawL : rawR; if (inv) { ly = ph - ly; ry = ph - ry; }
  for (const [sy, ey] of (sd.wingModeId === 'eclipse-lantern' ? [[ly - EC_W, ry - EC_W], [ly + EC_W, ry + EC_W]] : [[ly, ry]])) {
    if (Math.max(sy, ey) < -24 || Math.min(sy, ey) > ph + 24) continue;
    for (const [col, lw] of [['rgba(255,134,58,.18)', 34], ['rgba(255,184,74,.36)', 14], ['rgba(255,228,136,.84)', 4.2], ['#fff9de', 1.8]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(pw, ey); ctx.stroke(); }
    for (let i = 0; i < 8; i += 1) { const f = (i + 0.5) / 8; ctx.fillStyle = '#fff7cc'; ctx.beginPath(); ctx.arc(pw * f, sy + (ey - sy) * f + Math.sin(sd.duskEdgePulse + i * 1.4) * 3, i % 2 ? 1.4 : 2.1, 0, 6.29); ctx.fill(); }
  }
  ctx.restore();
}

export function drawCenterCompassDivider(ctx, le, re, ty, ph, sd) {
  const mx = (le + re) * 0.5, ky = ty + Math.max(26, Math.min(ph - 26, sd.position * ph));
  ctx.save(); ctx.strokeStyle = '#7f612b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx, ty + 12); ctx.lineTo(mx, ty + ph - 12); ctx.stroke();
  ctx.fillStyle = '#f4ca67'; ctx.strokeStyle = '#1b1411'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(mx, ky, 8, 0, 6.29); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1b1411'; ctx.beginPath(); ctx.arc(mx, ky, 2.6, 0, 6.29); ctx.fill();
  drawHudText(ctx, '☽', mx, ky - 16, 900, 10, '#9bb8ff'); drawHudText(ctx, '☀', mx, ky + 17, 900, 10, '#ffcf5c');
  ctx.restore();
}

export function drawSyncedBrassLoupe(ctx, bufs, sd, hi, lx, rx0, ty, dw, dh, pw, ph, mode) {
  const r = 46, sp = (r * 2) / (hi.loupeZoom || 2.2), cx = hi.loupeCanonicalX, cy = hi.loupeCanonicalY;
  const sx = dw / pw, sy = dh / ph, mir = mode === 'looking-glass-dusk', inv = mode === 'inverted-sky', ng = cy / ph <= sd.position;
  for (const [dx, dy, src, fx, fy, tag] of [[lx + cx * sx, ty + cy * sy, ng ? bufs.nightA : bufs.dayA, false, false, false], [rx0 + (mir ? pw - cx : cx) * sx, ty + (inv ? ph - cy : cy) * sy, ng ? bufs.nightB : bufs.dayB, mir, inv, true]]) {
    ctx.save(); ctx.beginPath(); ctx.arc(dx, dy, r, 0, 6.29); ctx.clip(); ctx.translate(dx, dy);
    if (fx) ctx.scale(-1, 1); if (fy) ctx.scale(1, -1);
    ctx.drawImage(src, cx - sp * 0.5, cy - sp * 0.5, sp, sp, -r, -r, r * 2, r * 2); ctx.restore();
    for (const [col, lw, rd] of [['#f5ca64', 4.4, r], ['#1b1411', 1.8, r + 2.2]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(dx, dy, rd, 0, 6.29); ctx.stroke(); }
    if (tag) { drawBadgePill(ctx, dx - 44, dy - r - 22, 88, 18, 9, 'rgba(20,24,38,.94)', '#f5ca64', 1.5); drawHudText(ctx, '2.2x LOUPE', dx, dy - r - 13, 900, 9.5, '#ffe680'); }
  }
}
