import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeFloatingNightMarket = (ed = 0) => assembleWorldBlueprint(
  'floating-night-market', ed, [84, 52, 218, 10.7, 1013], [280, 1, 304, 'planks'],
  '16,282,96,132,p,0,0,28,,#9c3630;120,282,102,152,p,1,1,34,b,#2b5966;230,282,100,140,p,2,0,30,,#782b2e;340,282,114,158,p,0,1,34,b,#265c63',
  'awning-left|aw|64|238||68,17;|bn|180|168|count,extra|100,5;|fl|170|88;boat-left|bt|102|346|recolor,moved|#bd3d37,0;boat-right|bt|374|350||#2d6875,1;|rf|238|344;|br|280|284||2;|fp|170|202;vendor|tf|332|286||baker,#c93838;|tr|446|288||oak,0;window-left|wn|64|194||cat/plant/26/28;window-right|wn|396|184||owl/hourglass/28/30;lamp-left|sl|112|294||58;lamp-right|sl|350|294||58;sign|sg|396|240||fish;|mn|418|48;|cn|312|48;|ch|308|132||2',
  { drawMidDecor(c, p, n, { winRow }) { winRow(246, 176, 2, 38, [true, true]); } }, 'mkt',
);
