import { composeClockmakersSquare } from './clockmakers-square-world.js';
import { composeCanalBookbinders } from './canal-bookbinders-world.js';
import { composeLighthousePier } from './lighthouse-pier-world.js';
import { composeAlpineCableTown } from './alpine-cable-town-world.js';
import { composeSpiceBazaar } from './spice-bazaar-world.js';
import { composeSteamViaduct } from './steam-viaduct-world.js';
import { composeGlasshouseGardens } from './glasshouse-gardens-world.js';
import { composeRooftopObservatory } from './rooftop-observatory-world.js';
import { composeWindmillRidge } from './windmill-ridge-world.js';
import { composeFloatingNightMarket } from './floating-night-market-world.js';
import { composeCastleBakery } from './castle-bakery-world.js';
import { composeMoonTideHarbour } from './moon-tide-harbour-world.js';

export const WORLD_COMPOSER_MAP = { 'clockmakers-square': composeClockmakersSquare, 'canal-bookbinders': composeCanalBookbinders, 'lighthouse-pier': composeLighthousePier, 'alpine-cable-town': composeAlpineCableTown, 'spice-bazaar': composeSpiceBazaar, 'steam-viaduct': composeSteamViaduct, 'glasshouse-gardens': composeGlasshouseGardens, 'rooftop-observatory': composeRooftopObservatory, 'windmill-ridge': composeWindmillRidge, 'floating-night-market': composeFloatingNightMarket, 'castle-bakery': composeCastleBakery, 'moon-tide-harbour': composeMoonTideHarbour };
export const composeWorldBlueprint = (id, ed = 0) => (WORLD_COMPOSER_MAP[id] || composeClockmakersSquare)(ed);
