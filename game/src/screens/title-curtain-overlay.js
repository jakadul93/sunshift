import { TOTAL_ARCHIVE_DIFFERENCES } from '../engine/world-archive-catalog.js';
export function renderTitleCurtain(box, st, h) {
  const n = Object.keys(st.provedPlates || {}).length;
  box.innerHTML = `<div class="tbak"><div class="tcrd"><div class="tlog">SUNSHIFT</div><div class="thok">Slide the Brass Sundial (Q/E) to sweep Day into Lantern-Light across both illustrated plates — half the differences hide in sunlight, half only wake after dusk before Midnight strikes.</div><div class="tscp">144 PLATES · ${TOTAL_ARCHIVE_DIFFERENCES.toLocaleString('en-US')} DIFFERENCES · 20 KINDS · 12 STORYBOOK WORLDS · 6 MODES</div><div class="trow"><button id="tplay" class="abtn pri">OPEN PLATE 1 ▶</button><button id="tatl" class="abtn sec">WORLD ATLAS (${n}/144)</button><button id="tcod" class="abtn sec">EQUINOX CODEX (20)</button></div></div></div>`;
  for (const [sel, fn] of [['#tplay', h.onStartPlay], ['#tatl', h.onOpenAtlas], ['#tcod', h.onOpenCodex]]) box.querySelector(sel).addEventListener('click', fn);
}
