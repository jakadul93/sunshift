import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeCanalBookbinders = (ed = 0) => assembleWorldBlueprint(
  'canal-bookbinders', ed, [88, 50, 212, 1.8, 211], [282, 1, 302, 'cobble'],
  '10,284,102,158,g,0,0,36,b,#6b3a2b;112,284,96,138,m,1,1,28,s;208,284,94,170,d,2,0,40,w,#3b617a;302,284,90,146,g,0,1,38,b;392,284,72,132,m,1,0,26',
  '|bn|162|160||94,5;|aw|60|242||70,18;boat-left|bt|98|344|recolor,flipped,reflection|#bd4a3c,0;boat-right|bt|378|346|pattern,moved|#366f8f,1;|rf|288|342|reflection:canal lantern shimmer cyan;|fp|62|204|swapped,missing;|br|146|286|count,tilted|2;reader|tf|236|284|flipped,swapped|watchmaker,#3c6e8f;|wv|60|90|missing,flipped;window-center|wn|254|190|silhouette,window-lit|books/cat/28/32;window-right|wn|346|186||owl/hourglass/26/30;lamp-left|sl|182|294||56;lamp-right|sl|318|294||56;|sg|346|244|sign-glow,tilted|cup;|mn|416|48;|cn|316|46;|ch|438|132||2;|tr|444|288||oak,0',
  { drawMidDecor(c, p, n, { winRow, bridge }) { winRow(124, 184, 2, 38, [true, true]); winRow(404, 186, 2, 26, [false, true]); bridge(236, 314, 128, 32); } }, 'canal',
);
