import { createInkPen, drawArchway, drawGableRoof, drawTimberCrossBeams, drawWindowFlowerbox } from '../art/storybook-ink-painter.js';

export function drawStorybookBuilding(ctx, sp, pal, ng) {
  const pen = createInkPen(ctx, ng); const { left: l, bottomY: by, width: w, height: h, style = 'gable', wallTone = 'primary', roofTone = 'primary' } = sp;
  const ty = by - h; const wf = wallTone === 'secondary' ? pal.wallSecondary : wallTone === 'accent' ? pal.wallAccent : pal.wallPrimary;
  const ws = pen.tone('rgba(12,16,36,.3)', 'rgba(72,46,26,.14)'); const rf = roofTone === 'secondary' ? pal.roofSecondary : pal.roofPrimary;
  pen.rect(l, ty, w, h, wf, 2.2, ws);
  if (sp.timberFrame) drawTimberCrossBeams(ctx, l + 4, ty + 6, w - 8, Math.min(48, h * 0.42), pen.tone('#2c293d', '#6b472b'));
  if (sp.stoneCourses) {
    const r = []; for (let y = ty + 14; y < by - 12; y += 14) r.push([l + 2, y, l + w - 2, y]);
    pen.segs(r, 1.2, pen.tone('rgba(18,22,42,.36)', 'rgba(62,46,34,.22)'));
    for (let y = ty + 6; y < by - 12; y += 18) pen.rect(l, y, 6, 8, pen.tone('#444b66', '#e6d6b8'), 1);
  }
  pen.rect(l - 2, by - 9, w + 4, 9, pen.tone('#3d435c', '#b8a68e'), 1.6);
  if (style === 'gable') { const rh = sp.roofHeight || 42; drawGableRoof(ctx, l, ty, w, rh, rf, pal.roofShade, pen.tone('#586285', '#ead4a2')); pen.circ(l + w * 0.5, ty - rh * 0.42, 6, pen.tone(pal.windowLit, '#7cb0d4'), 1.5); }
  else if (style === 'mansard') { const rh = sp.roofHeight || 34; const dx = l + w * 0.5; pen.poly([[l - 5, ty], [l + 10, ty - rh], [l + w - 10, ty - rh], [l + w + 5, ty]], rf, 2.2); pen.poly([[l + w * 0.54, ty - rh], [l + w - 10, ty - rh], [l + w + 5, ty], [l + w * 0.62, ty]], pal.roofShade, 0); pen.rect(dx - 9, ty - rh + 10, 18, 16, pen.tone(pal.windowLit, '#6c9ec2'), 1.6); pen.poly([[dx - 12, ty - rh + 10], [dx, ty - rh + 1], [dx + 12, ty - rh + 10]], pal.roofShade, 1.6); }
  else if (style === 'dome') { const r = w * 0.46; ctx.beginPath(); ctx.arc(l + w * 0.5, ty, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = rf; ctx.fill(); pen.stroke(2.2); ctx.stroke(); pen.segs([[l + w * 0.5, ty - r, l + w * 0.5, ty - r - 14]], 2.2); }
  else if (style === 'pagoda') { const rh = sp.roofHeight || 28; pen.poly([[l - 14, ty + 2], [l + w * 0.22, ty - rh], [l + w * 0.78, ty - rh], [l + w + 14, ty + 2]], rf, 2.2); }
  else if (style === 'battlement') { const n = Math.max(3, Math.floor(w / 20)); const st = w / n; for (let i = 0; i < n; i += 1) pen.rect(l + i * st + 2, ty - 12, Math.min(14, st - 4), 12, wf, 1.8, ws); }
  else if (style === 'spire') drawGableRoof(ctx, l + 4, ty, w - 8, sp.roofHeight || 66, rf, pal.roofShade, '#f2c864');
  if (sp.door) { const dw = sp.door.width || 22; const dh = sp.door.height || 34; const dx = l + w * (sp.door.offsetRatio ?? 0.5); if (ng) pen.glow(dx, by - 6, 32, 'rgba(255,198,92,.3)'); drawArchway(ctx, dx, by, dw, dh, pen.tone('#3d2a33', sp.door.color || '#7d4429'), pen.tone('#4f5573', '#e6d3ad')); if (ng) pen.rect(dx - 5, by - dh + 10, 10, 9, pal.windowLit, 1.1); pen.circ(dx + dw * 0.24, by - dh * 0.44, 2.1, '#f2c864', 0); }
  if (sp.balconyY) { pen.rect(l + 8, sp.balconyY, w - 16, 5, pen.tone('#3a415c', '#855a3b'), 1.6); const r = [[l + 8, sp.balconyY - 12, l + w - 8, sp.balconyY - 12]]; for (let x = l + 8; x <= l + w - 8; x += 8) r.push([x, sp.balconyY - 12, x, sp.balconyY]); pen.segs(r, 1.6); }
}

export function drawDecorativeWindowRow(ctx, l, ty, n, sp, ng, pal, mask = []) {
  const pen = createInkPen(ctx, ng);
  for (let i = 0; i < n; i += 1) {
    const x = l + i * sp; const lit = ng && (mask[i] ?? i % 2 === 0);
    if (lit) pen.glow(x + 8, ty + 11, 22, 'rgba(255,208,96,.36)');
    pen.rect(x, ty, 16, 22, pen.tone(lit ? pal.windowLit : pal.windowDark, '#5d8eb0'));
    if (lit) { ctx.fillStyle = pal.windowLitCore; ctx.fillRect(x + 3, ty + 3, 10, 14); } else if (!ng) pen.poly([[x + 2, ty + 14], [x + 12, ty + 2], [x + 14, ty + 2], [x + 2, ty + 18]], 'rgba(255,255,255,.36)', 0);
    pen.segs([[x + 8, ty, x + 8, ty + 22], [x, ty + 11, x + 16, ty + 11]], 1.3); drawWindowFlowerbox(ctx, x + 8, ty + 22, 20, ng);
  }
}
