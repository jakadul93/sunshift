import { drawConstellationProp, drawMoonProp } from './sky-and-celestial-backdrop.js';
import { drawEquinoxWindowProp } from './windows-and-attic-silhouettes.js';
import { drawChimneyProp, drawWeathervaneProp } from './rooftop-chimneys-and-vanes.js';
import { drawStreetlampProp } from './streetlamps-and-lantern-posts.js';
import { drawAwningProp, drawShopSignProp } from './awnings-and-shop-signs.js';
import { drawBuntingProp, drawTowerFlagProp } from './bunting-banners-and-flags.js';
import { drawBarrelClusterProp, drawFlowerpotOrCageProp, drawStoneFountainOrBench } from './street-props-and-carts.js';
import { drawExtraBushOrBirdProp, drawTreeProp } from './trees-foliage-and-fireflies.js';
import { drawBoatProp, drawWaterReflectionProp } from './boats-bridges-and-reflections.js';
import { drawBeaconBeamProp, drawClockFaceProp, drawWindmillSailsProp } from './beacons-domes-and-clocks.js';
import { drawTownsfolkProp } from './storybook-townsfolk-figures.js';

const PAINTERS = { moon: drawMoonProp, constellation: drawConstellationProp, window: drawEquinoxWindowProp, chimney: drawChimneyProp, weathervane: drawWeathervaneProp, streetlamp: drawStreetlampProp, awning: drawAwningProp, signboard: drawShopSignProp, bunting: drawBuntingProp, 'tower-flag': drawTowerFlagProp, barrels: drawBarrelClusterProp, flowerpot: drawFlowerpotOrCageProp, fountain: drawStoneFountainOrBench, tree: drawTreeProp, 'extra-detail': drawExtraBushOrBirdProp, boat: drawBoatProp, reflection: drawWaterReflectionProp, 'clock-face': drawClockFaceProp, beacon: drawBeaconBeamProp, 'windmill-sails': drawWindmillSailsProp, townsfolk: drawTownsfolkProp };

export function paintMutableProp(ctx, p, pal, ng, m) { PAINTERS[p.propType]?.(ctx, p, pal, ng, m && m.phase === 'night' && !ng ? null : m); }
