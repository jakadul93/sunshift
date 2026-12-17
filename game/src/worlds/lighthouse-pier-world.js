import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeLighthousePier = (ed = 0) => assembleWorldBlueprint(
  'lighthouse-pier', ed, [84, 54, 234, 2.9, 317], [282, 1, 308, 'planks'],
  '22,284,96,112,g,2,1,38,t,#3b5f78;118,284,88,96,m,1,0,28,,#8c3d2e;344,284,104,122,g,0,1,40,s,#6b3b24',
  '|bc|258|104|beacon-beam:lighthouse beam sweeps opposite|26;|aw|70|234||70,17;|fl|70|132;|bn|168|184|count,extra|94,5;boat-left|bt|108|346|flipped:harbour sloop faces opposite,pattern|#c9493b,1;boat-right|bt|356|350|recolor,moved|#316a8c,1;|br|194|286||2;sailor|tf|298|286||sailor,#2d688f;gull|ex|394|120||bird;|fp|34|288|tilted,resized;window-left|wn|70|198||cat/owl/24/28;window-right|wn|396|204||hourglass/books/28/30;lamp|sl|326|294||60;|sg|396|248|sign-glow,tilted|fish;|rf|240|344;|mn|416|48;|cn|150|48;|ch|428|146||2',
  { drawMidDecor(c, p, n, { pen, winRow }) { winRow(134, 212, 2, 34, [true, true]); pen.poly([[234, 284], [243, 118], [273, 118], [282, 284]], pen.tone('#727c99', '#faf5e8'), 2.2); const st = pen.tone('#6e2d3b', '#cf4338'); pen.poly([[237, 240], [239, 212], [277, 212], [279, 240]], st, 1.4); pen.poly([[240, 178], [242, 150], [274, 150], [276, 178]], st, 1.4); pen.rect(239, 114, 38, 6, pen.tone('#343c54', '#3d4f63'), 1.7); } }, 'pier',
);
