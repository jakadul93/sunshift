import { PLATE_HEIGHT, PLATE_WIDTH } from '../render/twin-plate-canvas-composer.js';
import { getDaylightPalette } from '../palette/daylight-gouache-palettes.js';
import { getLanternPalette } from '../palette/lantern-twilight-palettes.js';
import { applyStorybookPaperFinish } from '../palette/ink-and-paper-textures.js';
import { createInkPen, drawFairyLanternGarland } from '../art/storybook-ink-painter.js';
import { paintSkyAndHills } from '../props/sky-and-celestial-backdrop.js';
import { paintGroundAndWater } from '../props/foreground-cobbles-and-water.js';
import { drawDecorativeWindowRow, drawStorybookBuilding } from '../props/storybook-gable-buildings.js';
import { drawStoneBridgeArch } from '../props/boats-bridges-and-reflections.js';
import { paintMutableProp } from '../props/mutation-renderer-dispatch.js';
import { buildMutationLookupMap } from './plate-difference-planner.js';

const makeBuffer = () => Object.assign(document.createElement('canvas'), { width: PLATE_WIDTH, height: PLATE_HEIGHT });

export function renderPlateSceneLayer(ctx, bp, worldId, night, mutMap) {
  const pal = night ? getLanternPalette(worldId) : getDaylightPalette(worldId);
  const tools = { pen: createInkPen(ctx, night), winRow: (x, y, n, sp, m) => drawDecorativeWindowRow(ctx, x, y, n, sp, night, pal, m), bridge: (cx, wy, sp, ah) => drawStoneBridgeArch(ctx, cx, wy, sp, ah, pal, night), garland: (x1, x2, y, sag, b) => drawFairyLanternGarland(ctx, x1, x2, y, sag, b, night) };
  paintSkyAndHills(ctx, PLATE_WIDTH, PLATE_HEIGHT, pal, night, bp.sky); bp.drawBackDecor?.(ctx, pal, night, tools);
  paintGroundAndWater(ctx, PLATE_WIDTH, PLATE_HEIGHT, pal, night, bp.ground);
  for (const bld of bp.buildings || []) drawStorybookBuilding(ctx, bld, pal, night);
  bp.drawMidDecor?.(ctx, pal, night, tools);
  for (const prop of bp.mutableProps || []) paintMutableProp(ctx, prop, pal, night, mutMap?.[prop.id] || null);
  bp.drawFrontDecor?.(ctx, pal, night, tools); applyStorybookPaperFinish(ctx, PLATE_WIDTH, PLATE_HEIGHT, night);
}

export function buildTwinPlateBuffers(bp, worldId, diffs) {
  const map = buildMutationLookupMap(diffs); const [dayA, nightA, dayB, nightB] = [0, 1, 2, 3].map(makeBuffer);
  renderPlateSceneLayer(dayA.getContext('2d'), bp, worldId, false, null); renderPlateSceneLayer(nightA.getContext('2d'), bp, worldId, true, null);
  renderPlateSceneLayer(dayB.getContext('2d'), bp, worldId, false, map); renderPlateSceneLayer(nightB.getContext('2d'), bp, worldId, true, map);
  return { dayA, nightA, dayB, nightB };
}

export function renderSplitEquinoxThumbnail(cv, dayB, nightB, sp = 0.54) {
  const ctx = cv.getContext('2d'); const w = cv.width; const h = cv.height; const ly = h * sp - 4; const ry = h * sp + 4;
  ctx.clearRect(0, 0, w, h); ctx.drawImage(dayB, 0, 0, w, h);
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, ry); ctx.lineTo(0, ly); ctx.closePath(); ctx.clip(); ctx.drawImage(nightB, 0, 0, w, h); ctx.restore();
  ctx.strokeStyle = '#ffdf78'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ry); ctx.stroke();
}
