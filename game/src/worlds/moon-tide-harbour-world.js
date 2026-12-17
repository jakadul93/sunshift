import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeMoonTideHarbour = (ed = 0) => assembleWorldBlueprint(
  'moon-tide-harbour', ed, [82, 50, 226, 12.9, 1237], [284, 1, 310, 'planks'],
  '14,286,102,146,g,0,0,40,tb,#395c78;116,286,92,122,m,1,1,30,s,#783c2b;266,286,88,162,s,2,0,46,s,#32536e;354,286,104,138,g,0,1,38,t,#753f29',
  '|bc|310|84;|cf|310|168||18;|aw|64|240||72,17;|bn|162|166|count,extra|94,5;boat-left|bt|108|348||#bd4c3b,1;boat-right|bt|374|350|recolor,moved|#2f6a8c,1;|rf|246|346;|br|192|288||2;sailor|tf|260|292||sailor,#2f6f91;|wv|64|96;|fp|64|204;window-left|wn|64|182||cat/hourglass/26/28;window-right|wn|406|196||books/owl/28/30;lamp-left|sl|132|294||58;lamp-right|sl|356|294||58;|sg|406|244||fish;|mn|422|48;|cn|162|48;|ch|438|140||2',
  { drawMidDecor(c, p, n, { pen, winRow }) { winRow(130, 198, 2, 34, [true, true]); pen.segs([[234, 286, 234, 178], [234, 178, 200, 152]], 3); pen.rect(228, 240, 12, 46, pen.tone('#594238', '#9c683d'), 1.6); } }, 'harb',
);
