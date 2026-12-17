import { CAMPAIGN_WINGS } from './campaign-wings-manifest.js';
import { hashSeedString } from './seeded-plate-random.js';
import { WORLD_PALETTE_IDS } from '../palette/daylight-gouache-palettes.js';

const LABELS = "Clock Square|Clockmaker's Square;Canal Bindery|Canal Bookbinders;Light Pier|Lighthouse Pier;Alpine Tram|Alpine Cable-Town;Spice Bazaar|Spice Bazaar;Steam Viaduct|Steam Viaduct;Glass Garden|Glasshouse Gardens;Star Roofs|Rooftop Observatory;Windmill Ridge|Windmill Ridge;Lantern Canal|Floating Night-Market;Castle Bakery|Castle Bakery;Harbour Quay|Moon-Tide Harbour".split(';');
export const STORYBOOK_WORLDS = WORLD_PALETTE_IDS.map((id, i) => { const [shortLabel, name] = LABELS[i].split('|'); return { id, shortLabel, name }; });
const SUFFIXES = 'First Chime,Bell Walk,Mirror Noon,Silver Shutter,Amber Corridor,Umbra Sweep,Gilded Hour,High Lantern,Upside Noon,Sky Reflection,Four-Watch Bell,Grand Midnight'.split(',');

export function buildAllEquinoxPlates() {
  const plates = []; let n = 0;
  CAMPAIGN_WINGS.forEach((wg, wi) => {
    for (let ed = 0; ed < 2; ed += 1) STORYBOOK_WORLDS.forEach((wd, wdi) => {
      n += 1;
      plates.push({ plateNumber: n, id: `plate-${n}`, worldId: wd.id, worldName: wd.name, worldIndex: wdi, wingId: wg.id, wingIndex: wi, editionIndex: ed, title: `${wd.name}: ${SUFFIXES[wi * 2 + ed]}`, seed: hashSeedString(`sunshift-${wd.id}-${wg.id}-${ed}`), totalSlips: wg.totalSlips, daySlips: wg.daySlips, nightSlips: wg.nightSlips });
    });
  });
  return plates;
}

export const ALL_EQUINOX_PLATES = buildAllEquinoxPlates();
export const TOTAL_ARCHIVE_DIFFERENCES = ALL_EQUINOX_PLATES.reduce((s, p) => s + p.totalSlips, 0);
export const getPlateByNumber = (n) => ALL_EQUINOX_PLATES[Math.max(0, Math.min(ALL_EQUINOX_PLATES.length - 1, (Number(n) || 1) - 1))];
