import { computeClockUrgency } from '../clock/midnight-bell-countdown.js';
import { drawBadgePill, drawHudText } from '../palette/brass-chrome-palettes.js';

export function drawMidnightArcGauge(cv, clk) {
  if (!cv) return;
  const ctx = cv.getContext('2d'); const u = computeClockUrgency(clk);
  ctx.clearRect(0, 0, cv.width, cv.height);
  drawBadgePill(ctx, 1, 1, cv.width - 2, cv.height - 2, 8, '#131826', u.urgencyTier === 'critical' ? '#e8584c' : '#a67f35', 1.5);
  const cx = 38; const cy = 33; const r = 24; const sky = ctx.createLinearGradient(cx - r, 7, cx + r, 7);
  sky.addColorStop(0, '#5ba7e0'); sky.addColorStop(0.52, '#eb9d42'); sky.addColorStop(1, '#1a2757');
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = sky; ctx.fill(); ctx.strokeStyle = '#f2c864'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 1.1; ctx.beginPath();
  for (let i = 0; i <= 6; i += 1) { const a = Math.PI + (i * Math.PI) / 6; ctx.moveTo(cx + Math.cos(a) * (r - 4.5), cy + Math.sin(a) * (r - 4.5)); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
  ctx.stroke();
  const sa = Math.PI + Math.min(0.95, Math.max(0.05, u.progressToMidnight)) * Math.PI;
  ctx.fillStyle = u.progressToMidnight > 0.6 ? '#fff2b0' : '#ffcf54'; ctx.strokeStyle = '#1b1411'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.arc(cx + Math.cos(sa) * (r - 7), cy + Math.sin(sa) * (r - 7), 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  drawHudText(ctx, 'XII', cx + r - 8, cy - 2, 900, 7.5, '#fff4cc', 'center', 'alphabetic');
  drawHudText(ctx, u.formattedLeft, 72, 4, 900, 16.5, u.urgencyTier === 'critical' ? '#ff796b' : '#ffe38a', 'left', 'top');
  drawHudText(ctx, 'TO MIDNIGHT', 72, 24, 800, 8.5, '#d4d9e8', 'left', 'top');
  ctx.strokeStyle = '#3b4561'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(148, 6); ctx.lineTo(148, 34); ctx.stroke();
  for (let i = 0; i < 3; i += 1) { const bx = 164 + i * 16; ctx.fillStyle = i < u.bellsLeft ? '#f5c656' : '#3a4259'; ctx.beginPath(); ctx.arc(bx, 13, 4, Math.PI, 0); ctx.lineTo(bx + 4.8, 18); ctx.lineTo(bx - 4.8, 18); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#1b1411'; ctx.lineWidth = 1; ctx.stroke(); }
  drawHudText(ctx, `${u.bellsLeft} BELL${u.bellsLeft === 1 ? '' : 'S'}`, 180, 24, 800, 8.5, '#e5d4a6', 'center', 'top');
}
