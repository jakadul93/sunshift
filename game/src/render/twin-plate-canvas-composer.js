/** Composites twin offscreen Day & Night plates through the synced Horizontal Sunset Sundial. */
import { buildNightClipPolygon, terminatorBoundaryY } from '../sundial/day-night-terminator-state.js';
import { mapCanonicalToRightPlate } from '../spots/twenty-equinox-mutations.js';

export const STAGE_CANVAS_WIDTH = 1008; export const STAGE_CANVAS_HEIGHT = 456;
export const PLATE_WIDTH = 472; export const PLATE_HEIGHT = 376;
export const DISPLAY_WIDTH = 492; export const DISPLAY_HEIGHT = 420;
export const LEFT_PLATE_X = 6; export const RIGHT_PLATE_X = 510; export const PLATE_TOP_Y = 8;
const LABEL_FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';

export const getPlateViewportRects = () => ({ left: { originX: LEFT_PLATE_X, originY: PLATE_TOP_Y, width: DISPLAY_WIDTH, height: DISPLAY_HEIGHT }, right: { originX: RIGHT_PLATE_X, originY: PLATE_TOP_Y, width: DISPLAY_WIDTH, height: DISPLAY_HEIGHT } });

export function hitTestStagePanels(cx, cy) {
  for (const [panelSide, ox] of [['left', LEFT_PLATE_X], ['right', RIGHT_PLATE_X]]) {
    if (cx >= ox && cx <= ox + DISPLAY_WIDTH && cy >= PLATE_TOP_Y && cy <= PLATE_TOP_Y + DISPLAY_HEIGHT) {
      return { panelSide, localX: ((cx - ox) / DISPLAY_WIDTH) * PLATE_WIDTH, localY: ((cy - PLATE_TOP_Y) / DISPLAY_HEIGHT) * PLATE_HEIGHT };
    }
  }
  return null;
}

export function drawSingleEquinoxPlate(ctx, dayB, nightB, sd, ox, oy, opts = {}) {
  ctx.save(); ctx.translate(ox, oy); ctx.beginPath(); ctx.rect(0, 0, DISPLAY_WIDTH, DISPLAY_HEIGHT); ctx.clip();
  ctx.scale(DISPLAY_WIDTH / PLATE_WIDTH, DISPLAY_HEIGHT / PLATE_HEIGHT);
  if (opts.mirrorRight) { ctx.translate(PLATE_WIDTH, 0); ctx.scale(-1, 1); }
  if (opts.invertRight) { ctx.translate(0, PLATE_HEIGHT); ctx.scale(1, -1); }
  ctx.drawImage(dayB, 0, 0, PLATE_WIDTH, PLATE_HEIGHT);
  if (sd.wingModeId === 'four-watch-split') {
    const hw = PLATE_WIDTH * 0.5; const hh = PLATE_HEIGHT * 0.5;
    for (let q = 0; q < 4; q += 1) { const p = (sd.position + q * 0.25) % 1; if (p >= 0.45 && p <= 0.92) { ctx.save(); ctx.beginPath(); ctx.rect((q % 2) * hw, Math.floor(q / 2) * hh, hw, hh); ctx.clip(); ctx.drawImage(nightB, 0, 0, PLATE_WIDTH, PLATE_HEIGHT); ctx.restore(); } }
  } else {
    const poly = buildNightClipPolygon(sd, PLATE_WIDTH, PLATE_HEIGHT);
    ctx.save(); ctx.beginPath(); poly.forEach((pt, i) => (i ? ctx.lineTo(pt.pointX, pt.pointY) : ctx.moveTo(pt.pointX, pt.pointY)));
    ctx.closePath(); ctx.clip(); ctx.drawImage(nightB, 0, 0, PLATE_WIDTH, PLATE_HEIGHT); ctx.restore();
  }
  ctx.restore();
}

export function drawBrassPlateFrame(ctx, ox, oy) {
  ctx.save(); ctx.fillStyle = '#0f131d'; ctx.fillRect(ox - 3, oy - 3, DISPLAY_WIDTH + 6, DISPLAY_HEIGHT + 6);
  const g = ctx.createLinearGradient(ox, oy - 3, ox + DISPLAY_WIDTH, oy + DISPLAY_HEIGHT + 3);
  g.addColorStop(0, '#f4ca67'); g.addColorStop(0.5, '#b88830'); g.addColorStop(1, '#ecc15e');
  ctx.strokeStyle = g; ctx.lineWidth = 3.2; ctx.strokeRect(ox - 1.5, oy - 1.5, DISPLAY_WIDTH + 3, DISPLAY_HEIGHT + 3);
  ctx.strokeStyle = '#1b1411'; ctx.lineWidth = 1.4; ctx.strokeRect(ox, oy, DISPLAY_WIDTH, DISPLAY_HEIGHT);
  ctx.restore();
}

function drawCornerTag(ctx, ox, oy, label) {
  ctx.save(); ctx.font = `800 10px ${LABEL_FONT}`; const tw = ctx.measureText(label).width + 16;
  ctx.fillStyle = 'rgba(16,21,34,.82)'; ctx.strokeStyle = 'rgba(242,200,100,.65)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.roundRect(ox + 8, oy + 8, tw, 18, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f8ecd0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, ox + 8 + tw * 0.5, oy + 17.5); ctx.restore();
}

export function composeTwinEquinoxPlates(ctx, bufs, st, gfx) {
  const { sundialState: sd, chainState: ch, hintState: hi, wingMode: wg } = st;
  const id = wg.id; const mir = id === 'looking-glass-dusk'; const inv = id === 'inverted-sky';
  const sx = DISPLAY_WIDTH / PLATE_WIDTH; const sy = DISPLAY_HEIGHT / PLATE_HEIGHT;
  ctx.save(); ctx.clearRect(0, 0, STAGE_CANVAS_WIDTH, STAGE_CANVAS_HEIGHT);
  if (ch.boardShake > 0) ctx.translate(Math.sin(ch.boardShake * 52) * 4.5 * ch.boardShake, 0);
  drawBrassPlateFrame(ctx, LEFT_PLATE_X, PLATE_TOP_Y);
  drawBrassPlateFrame(ctx, RIGHT_PLATE_X, PLATE_TOP_Y);
  drawSingleEquinoxPlate(ctx, bufs.dayA, bufs.nightA, sd, LEFT_PLATE_X, PLATE_TOP_Y);
  drawSingleEquinoxPlate(ctx, bufs.dayB, bufs.nightB, sd, RIGHT_PLATE_X, PLATE_TOP_Y, { mirrorRight: mir, invertRight: inv });
  drawCornerTag(ctx, LEFT_PLATE_X, PLATE_TOP_Y, 'ORIGINAL');
  drawCornerTag(ctx, RIGHT_PLATE_X, PLATE_TOP_Y, mir ? 'MIRRORED COPY' : inv ? 'INVERTED COPY' : 'EQUINOX COPY');
  const ly = terminatorBoundaryY(sd.position, 0, PLATE_HEIGHT) * sy; const ry = terminatorBoundaryY(sd.position, 1, PLATE_HEIGHT) * sy;
  gfx.drawDuskRibbon?.(ctx, LEFT_PLATE_X, PLATE_TOP_Y, DISPLAY_WIDTH, DISPLAY_HEIGHT, sd, ly, ry, false, false);
  gfx.drawDuskRibbon?.(ctx, RIGHT_PLATE_X, PLATE_TOP_Y, DISPLAY_WIDTH, DISPLAY_HEIGHT, sd, ly, ry, mir, inv);
  gfx.drawCenterCompassDivider?.(ctx, LEFT_PLATE_X + DISPLAY_WIDTH, RIGHT_PLATE_X, PLATE_TOP_Y, DISPLAY_HEIGHT, sd);
  const mapDisp = (cx, cy) => { const p = mapCanonicalToRightPlate(cx, cy, PLATE_WIDTH, PLATE_HEIGHT, id); return { displayX: p.displayX * sx, displayY: p.displayY * sy }; };
  gfx.drawStampsAndPopups?.(ctx, ch, hi, LEFT_PLATE_X, RIGHT_PLATE_X, PLATE_TOP_Y, DISPLAY_WIDTH, DISPLAY_HEIGHT, sx, sy, mapDisp);
  if (hi.loupeEnabled && hi.loupeVisible) gfx.drawSyncedLoupe?.(ctx, bufs, sd, hi, LEFT_PLATE_X, RIGHT_PLATE_X, PLATE_TOP_Y, DISPLAY_WIDTH, DISPLAY_HEIGHT, PLATE_WIDTH, PLATE_HEIGHT, id);
  ctx.restore();
}
