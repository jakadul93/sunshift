/** Draws compass-rose stamps on both plates, Dusk-Edge x2 popups, miss ripples & Firefly guide. */
import { ATELIER_FONT, BRASS_CHROME_TOKENS as TOK, drawBadgePill, drawHudText } from '../palette/brass-chrome-palettes.js';
import { computeFireflyCoordinates } from '../hint/firefly-lantern-guide.js';

const ring = (ctx, x, y, r, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); };
const aura = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => g.addColorStop(k, c)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r1, 0, Math.PI * 2); ctx.fill(); };

export function drawStampsAndFeedback(ctx, ch, hi, lx, rx, ty, dw, dh, sx, sy, mapDisp) {
  for (const s of ch.stamps) { const p = mapDisp(s.anchorX, s.anchorY); drawStamp(ctx, lx + s.anchorX * sx, ty + s.anchorY * sy, s); drawStamp(ctx, rx + p.displayX, ty + p.displayY, s); }
  for (const sp of ch.sparks) {
    const p = mapDisp(sp.posX, sp.posY); ctx.save(); ctx.globalAlpha = Math.max(0, 1 - sp.ageSeconds / sp.maxAgeSeconds); ctx.fillStyle = sp.color;
    ctx.beginPath(); ctx.arc(lx + sp.posX * sx, ty + sp.posY * sy, sp.size, 0, 6.29); ctx.arc(rx + p.displayX, ty + p.displayY, sp.size, 0, 6.29); ctx.fill(); ctx.restore();
  }
  for (const r of ch.missRipples) {
    const k = r.ageSeconds / r.maxAgeSeconds; const rt = r.panelSide === 'right';
    const p = rt ? mapDisp(r.anchorX, r.anchorY) : { displayX: r.anchorX * sx, displayY: r.anchorY * sy };
    const cx = (rt ? rx : lx) + p.displayX; const cy = ty + p.displayY;
    ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k); ring(ctx, cx, cy, 10 + k * 22, '#ff5a52', 3);
    ctx.beginPath(); ctx.moveTo(cx - 7, cy - 7); ctx.lineTo(cx + 7, cy + 7); ctx.moveTo(cx + 7, cy - 7); ctx.lineTo(cx - 7, cy + 7); ctx.stroke(); ctx.restore();
  }
  const bug = computeFireflyCoordinates(hi);
  if (bug) {
    const rc = mapDisp(bug.centerX, bug.centerY); const rb = mapDisp(bug.bugX, bug.bugY);
    drawFirefly(ctx, lx + bug.centerX * sx, ty + bug.centerY * sy, lx + bug.bugX * sx, ty + bug.bugY * sy, bug, false, lx, dw);
    drawFirefly(ctx, rx + rc.displayX, ty + rc.displayY, rx + rb.displayX, ty + rb.displayY, bug, true, rx, dw);
  }
  for (const pop of ch.floatingPopups) {
    if (pop.maxAgeSeconds > 100) continue;
    const p = mapDisp(pop.anchorX, pop.anchorY);
    const dx = Math.max(rx + 108, Math.min(rx + dw - 108, rx + p.displayX)); const dy = Math.max(ty + 44, ty + p.displayY - 24 - Math.min(16, pop.ageSeconds * 16));
    ctx.save(); ctx.globalAlpha = Math.max(0, 1 - Math.max(0, pop.ageSeconds - 1.4) / 0.9);
    ctx.font = `900 12px ${ATELIER_FONT}`; const w1 = ctx.measureText(pop.primaryText).width;
    ctx.font = `800 10.5px ${ATELIER_FONT}`; const bw = Math.max(w1, ctx.measureText(pop.secondaryText).width) + 20;
    drawBadgePill(ctx, dx - bw * 0.5, dy - 18, bw, 36, 9, 'rgba(20,24,38,.94)', pop.inDuskEdge ? '#ffe478' : '#f2c864', 2);
    drawHudText(ctx, pop.primaryText, dx, dy - 7, 900, 12, '#ffe680'); drawHudText(ctx, pop.secondaryText, dx, dy + 8, 800, 10.5, '#f8f2e2'); ctx.restore();
  }
}

function drawStamp(ctx, cx, cy, st) {
  const r = Math.min(20, Math.max(16, st.radius * 0.82)) * (st.ageSeconds < 0.22 ? 1 + (0.22 - st.ageSeconds) * 1.1 : 1);
  const col = st.inDuskEdge ? TOK.stampDuskRing : st.phase === 'night' ? TOK.stampNightRing : TOK.stampDayRing;
  ctx.save(); ctx.translate(cx, cy); ring(ctx, 0, 0, r, '#1b1411', 4.0); ring(ctx, 0, 0, r, col, 2.4);
  ctx.beginPath(); for (let i = 0; i < 4; i += 1) { const a = (i * Math.PI) / 2; ctx.moveTo(Math.cos(a) * (r - 2.5), Math.sin(a) * (r - 2.5)); ctx.lineTo(Math.cos(a) * (r + 3.5), Math.sin(a) * (r + 3.5)); } ctx.stroke();
  const bx = r * 0.78; const by = -bx;
  ctx.fillStyle = st.phase === 'night' ? '#3654b8' : '#c97816'; ctx.beginPath(); ctx.arc(bx, by, 8.5, 0, 6.29); ctx.fill(); ring(ctx, bx, by, 8.5, '#fff5d6', 1.4);
  drawHudText(ctx, String(st.orderNumber), bx, by + 0.5, 900, 9.5, '#fff'); ctx.restore();
}

function drawFirefly(ctx, cx, cy, bx, by, bug, show, ox, dw) {
  ctx.save(); ctx.globalAlpha = bug.fadeAlpha;
  aura(ctx, cx, cy, 4, bug.orbitRadius + 16, [[0, 'rgba(255,234,128,.24)'], [1, 'rgba(255,234,128,0)']]);
  ctx.setLineDash([5, 5]); ring(ctx, cx, cy, bug.orbitRadius, '#ffeb8a', 2); ctx.setLineDash([]);
  aura(ctx, bx, by, 1, 14, [[0, '#fffce0'], [0.45, 'rgba(255,224,96,.85)'], [1, 'rgba(255,224,96,0)']]);
  ctx.fillStyle = '#fffbe3'; ctx.beginPath(); ctx.arc(bx, by, 4.2, 0, Math.PI * 2); ctx.fill(); ring(ctx, bx, by, 4.2, '#1b1411', 1.2);
  if (show) {
    const lx = Math.max(ox + 60, Math.min(ox + dw - 60, cx)); const ly = cy + bug.orbitRadius + 6;
    drawBadgePill(ctx, lx - 56, ly, 112, 18, 9, 'rgba(22,26,42,.92)', '#ffe478', 1.4);
    drawHudText(ctx, bug.targetPhase === 'night' ? 'FIREFLY · NIGHT' : 'FIREFLY · DAY', lx, ly + 9, 800, 9.5, '#fff5c4');
  }
  ctx.restore();
}
