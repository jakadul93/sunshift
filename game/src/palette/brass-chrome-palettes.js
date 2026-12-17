/** Antique brass chrome, wax seal crimson, dusk-gold tokens & shared canvas label helpers. */
export const ATELIER_FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
export const BRASS_CHROME_TOKENS = {
  goldBright: '#f6cf6d', goldMid: '#c9973b', goldDeep: '#7d5b20', duskEdgeCore: '#fff3be', duskEdgeAmber: '#f7a23b',
  duskEdgeViolet: '#6675e8', stampDayRing: '#f4b533', stampNightRing: '#7ea8ff', stampDuskRing: '#ffe573',
  waxCrimson: '#c93b3b', inkStroke: '#1b1411', fireflyCore: '#fff9cf', fireflyAura: 'rgba(255,224,102,.72)',
};

export function drawBadgePill(ctx, x, y, w, h, r, fill, stroke, lw = 1.6) {
  ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke();
}

export function drawHudText(ctx, text, x, y, weight, size, fill, align = 'center', base = 'middle') {
  ctx.fillStyle = fill; ctx.font = `${weight} ${size}px ${ATELIER_FONT}`;
  ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(text, x, y);
}
