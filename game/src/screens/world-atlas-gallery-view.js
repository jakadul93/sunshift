import { CAMPAIGN_WINGS } from '../engine/campaign-wings-manifest.js';
import { ALL_EQUINOX_PLATES, STORYBOOK_WORLDS, TOTAL_ARCHIVE_DIFFERENCES } from '../engine/world-archive-catalog.js';
import { composeWorldBlueprint } from '../worlds/world-composer-registry.js';
import { buildTwinPlateBuffers } from '../engine/plate-buffer-cache.js';

const thumbCache = {};

function getWorldArt(wid) {
  if (!thumbCache[wid]) { const b = buildTwinPlateBuffers(composeWorldBlueprint(wid, 0), wid, []); thumbCache[wid] = { day: b.dayA, night: b.nightA }; }
  return thumbCache[wid];
}

function paintCardArt(cv, dB, nB, wi) {
  const ctx = cv.getContext('2d'); const w = cv.width; const h = cv.height; ctx.clearRect(0, 0, w, h); ctx.save();
  if (wi === 1) { ctx.translate(w, 0); ctx.scale(-1, 1); } else if (wi === 4) { ctx.translate(0, h); ctx.scale(1, -1); }
  ctx.drawImage(dB, 0, 0, w, h); ctx.strokeStyle = wi === 3 ? '#ffaa44' : '#ffdf78'; ctx.lineWidth = 2.2;
  if (wi === 2) { const by = h * 0.48 - 22; ctx.save(); ctx.beginPath(); ctx.rect(0, by, w, 44); ctx.clip(); ctx.drawImage(nB, 0, 0, w, h); ctx.restore(); ctx.strokeRect(0, by, w, 44); }
  else if (wi === 5) {
    const hw = w * 0.5; const hh = h * 0.5;
    for (const [c, r] of [[1, 0], [0, 1]]) { ctx.save(); ctx.beginPath(); ctx.rect(c * hw, r * hh, hw, hh); ctx.clip(); ctx.drawImage(nB, 0, 0, w, h); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(hw, 0); ctx.lineTo(hw, h); ctx.moveTo(0, hh); ctx.lineTo(w, hh); ctx.stroke();
  } else {
    const ly = h * 0.48 - 6; const ry = h * 0.48 + 6;
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, ry); ctx.lineTo(0, ly); ctx.closePath(); ctx.clip(); ctx.drawImage(nB, 0, 0, w, h); ctx.restore();
    ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ry); ctx.stroke();
  }
  ctx.restore();
}

function drawWingCards(box, stats, curNum, onSelect, onClose, activeWing, setWing) {
  const proved = Object.keys(stats.provedPlates || {}).length;
  const wingPlates = ALL_EQUINOX_PLATES.filter((p) => p.wingIndex === activeWing);
  const locked = activeWing === 5 && proved < 60;
  box.innerHTML = `<div class="ash"><div class="otop"><div><div class="otit">GRAND EQUINOX ATLAS · 12 STORYBOOK WORLDS · 144 PLATES</div><div class="osub">6 Escalating Modes · ${TOTAL_ARCHIVE_DIFFERENCES.toLocaleString('en-US')} Differences · ${proved}/144 Plates Proved · ${stats.totalStars}/${ALL_EQUINOX_PLATES.length * 3} Stars</div></div><button id="atlas-return-btn" class="ocls">RETURN TO PLATE (ESC)</button></div><div class="wbar">${CAMPAIGN_WINGS.map((w, i) => `<button class="wtab${i === activeWing ? ' act' : ''}${i === 5 && proved < 60 ? ' lk' : ''}" data-wi="${i}">${w.romanTag} · ${w.name}<span class="wcnt">${w.shortRule} · 24 plates</span></button>`).join('')}</div><div id="wgrd" class="wgrd"></div></div>`;
  const grid = box.querySelector('#wgrd');
  STORYBOOK_WORLDS.forEach((wd, idx) => {
    const [ed0, ed1] = [0, 1].map((e) => wingPlates.find((p) => p.worldIndex === idx && p.editionIndex === e));
    const r0 = stats.provedPlates[ed0.plateNumber]; const r1 = stats.provedPlates[ed1.plateNumber];
    const st = Math.max(r0?.stars || 0, r1?.stars || 0); const cur = curNum === ed0.plateNumber || curNum === ed1.plateNumber;
    const card = document.createElement('div'); card.className = `wcrd${st ? ' pr' : ''}${cur ? ' cur' : ''}`;
    card.innerHTML = `<canvas class="wthm" width="232" height="114"></canvas><div class="wft"><span class="wnm">${wd.name}</span><div class="weds"><span class="wst">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span><button class="wed${r0 ? ' done' : ''}" data-pl="${ed0.plateNumber}">I</button><button class="wed${r1 ? ' done' : ''}" data-pl="${ed1.plateNumber}">II</button></div></div>`;
    const pair = getWorldArt(wd.id); paintCardArt(card.querySelector('canvas'), pair.day, pair.night, activeWing);
    if (!locked) card.addEventListener('click', (e) => { const b = e.target.closest('.wed'); onSelect(b ? Number(b.dataset.pl) : ed0.plateNumber); });
    grid.appendChild(card);
  });
  box.querySelectorAll('.wtab').forEach((b) => b.addEventListener('click', () => setWing(Number(b.dataset.wi))));
  box.querySelector('#atlas-return-btn').addEventListener('click', onClose);
}

export function renderWorldAtlasScreen(box, stats, curNum, onSelect, onClose, initialWing = null) {
  let active = initialWing ?? (ALL_EQUINOX_PLATES[Math.max(0, curNum - 1)] || ALL_EQUINOX_PLATES[0]).wingIndex;
  const rerender = (w = active) => { active = w; drawWingCards(box, stats, curNum, onSelect, onClose, active, rerender); };
  rerender();
}
