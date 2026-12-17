import { TWENTY_MUTATION_KINDS } from '../spots/twenty-equinox-mutations.js';
import { STORYBOOK_WORLDS } from '../engine/world-archive-catalog.js';
import { composeWorldBlueprint } from '../worlds/world-composer-registry.js';
import { buildTwinPlateBuffers } from '../engine/plate-buffer-cache.js';
import { drawHudText } from '../palette/brass-chrome-palettes.js';

const SAMPLES = Object.fromEntries(
  'missing|0|clock-weathervane|weathervane missing;extra|10|castle-bird|extra rooftop pigeon;recolor|0|clock-bakery-awning|awning recoloured;count|0|clock-bunting|bunting flags: 5 to 3;flipped|2|pier-boat-left|sloop faces opposite;tilted|8|mill-sails|sails turned sharply;resized|7|obs-clock|dial scaled larger;moved|0|clock-fountain|fountain shifted right;pattern|4|spice-awning-left|awning checkered;swapped|0|clock-flowerpot|pot swapped for cage;window-lit|0|clock-east-window|bookshop window lit;lamp-out|3|alpine-lamp|station lamp stays dark;constellation|7|obs-stars|extra night stars;moon-phase|11|harb-moon|crescent turned full;silhouette|0|clock-attic-window|attic cat -> hourglass;sign-glow|9|mkt-sign|sign glows emerald;beacon-beam|2|pier-beacon|beam sweeps opposite;fireflies|6|glass-tree-left|fireflies awake in oak;chimney-sparks|5|viaduct-chimney|embers rising at dusk;reflection|1|canal-reflection|water shimmer cyan'.split(';').map((r) => { const p = r.split('|'); return [p[0], [STORYBOOK_WORLDS[+p[1]].id, p[2], p[3]]]; }),
);

const cache = {};

function renderPair(k, target) {
  if (!cache[k.id]) {
    const [wid, pid] = SAMPLES[k.id]; const bp = composeWorldBlueprint(wid, 0);
    const pr = bp.mutableProps.find((x) => x.id === pid) || bp.mutableProps[0]; const fy = pr.anchorY + (pr.focusOffsetY || 0);
    const bufs = buildTwinPlateBuffers(bp, wid, [{ id: `c-${k.id}`, propId: pr.id, kindId: k.id, phase: k.phase, anchorX: pr.anchorX, anchorY: fy }]);
    const ng = k.phase === 'night'; const a = ng ? bufs.nightA : bufs.dayA; const b = ng ? bufs.nightB : bufs.dayB;
    const cv = Object.assign(document.createElement('canvas'), { width: 180, height: 66 }); const ctx = cv.getContext('2d');
    const sx = Math.max(0, Math.min(a.width - 92, pr.anchorX - 46)); const sy = Math.max(0, Math.min(a.height - 66, fy - 33));
    const rx = ((pr.anchorX - sx) / 92) * 88; const ry = fy - sy;
    ctx.drawImage(a, sx, sy, 92, 66, 0, 0, 88, 66); ctx.drawImage(b, sx, sy, 92, 66, 92, 0, 88, 66);
    ctx.fillStyle = '#151822'; ctx.fillRect(88, 0, 4, 66);
    for (const off of [0, 92]) for (const [c, lw] of [['#1b1411', 3.2], [ng ? '#8cb4ff' : '#ffd86b', 1.7]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(off + rx, ry, 17, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = 'rgba(18,22,34,.84)'; ctx.fillRect(3, 3, 15, 13); ctx.fillRect(95, 3, 15, 13);
    drawHudText(ctx, 'A', 10.5, 9.5, 900, 9, '#fff3cc'); drawHudText(ctx, 'B', 102.5, 9.5, 900, 9, '#fff3cc'); cache[k.id] = cv;
  }
  target.getContext('2d').drawImage(cache[k.id], 0, 0, target.width, target.height);
}

export function renderCodexScreen(box, stats, onClose) {
  const caught = TWENTY_MUTATION_KINDS.filter((k) => stats.codexCounts[k.id] > 0).length;
  box.innerHTML = `<div class="csh"><div class="otop"><div><div class="otit">THE EQUINOX CODEX · 20 KINDS OF DIFFERENCE</div><div class="osub">Real Plate A vs Plate B cutouts · ${caught}/20 proved · ${stats.totalFoundAllTime.toLocaleString('en-US')} slips caught</div></div><button id="codex-return-btn" class="ocls">RETURN TO PLATE (ESC)</button></div><div class="csec cday"><span>10 DAYLIGHT MUTATIONS — SUNLIT PLATES</span><span>KINDS 1–10</span></div><div id="cdg" class="cgrd"></div><div class="csec cngt"><span>10 LANTERN-LIGHT MUTATIONS — WAKE WHEN YOU SWEEP NIGHT</span><span>KINDS 11–20</span></div><div id="cng" class="cgrd"></div></div>`;
  for (const [sel, ph, cls] of [['#cdg', 'day', 'dc'], ['#cng', 'night', 'nc']]) {
    const grid = box.querySelector(sel);
    for (const k of TWENTY_MUTATION_KINDS.filter((x) => x.phase === ph)) {
      const card = document.createElement('div'); card.className = `ccrd ${cls}`;
      card.innerHTML = `<div class="chd"><span>${k.index} · ${k.label}</span><span class="ccnt">x${stats.codexCounts[k.id] || 0}</span></div><canvas class="cpair" width="180" height="66"></canvas><div class="ccap">${SAMPLES[k.id][2]}</div>`;
      grid.appendChild(card); renderPair(k, card.querySelector('canvas'));
    }
  }
  box.querySelector('#codex-return-btn').addEventListener('click', onClose);
}
