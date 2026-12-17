import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeGlasshouseGardens = (ed = 0) => assembleWorldBlueprint(
  'glasshouse-gardens', ed, [86, 50, 222, 7.4, 733], [288, 1, 320, 'cobble'],
  '16,290,96,122,d,0,0,40,,#2e6e5c;128,290,120,148,d,2,1,54,w,#2b6156;266,290,92,118,g,1,0,36,t;364,290,92,132,d,0,1,38',
  '|wv|188|84|missing,flipped;|aw|312|242||68,17;|bn|256|186||94,5;|fn|118|306;tree-left|tr|46|298||oak,0;tree-right|tr|444|296|fireflies,recolor|pine,1;|fp|244|300;|br|354|296||2;botanist|tf|296|304||baker,#2f826d;bird|ex|64|132||bird;window-main|wn|188|188||plant/cat/30/32;window-east|wn|410|204||owl/books/26/30;lamp-left|sl|158|308||58;lamp-right|sl|382|308||58;|rf|224|350;|sg|312|206||cup;|mn|418|48;|cn|314|46',
  { drawMidDecor(c, p, n, { pen }) { pen.segs([144, 166, 188, 210, 232].map((rx) => [rx, 142, rx, 288]), 1.5, pen.tone('#75a6b5', '#2d6157')); pen.rect(134, 212, 108, 6, pen.tone('#2b5463', '#e6f5ed'), 1.3); } }, 'glass',
);
