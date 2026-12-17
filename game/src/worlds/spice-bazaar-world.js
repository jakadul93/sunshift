import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeSpiceBazaar = (ed = 0) => assembleWorldBlueprint(
  'spice-bazaar', ed, [82, 54, 224, 5.2, 523], [298, 0, 320, 'cobble'],
  '12,300,98,136,d,0,0,42,,#2b6f7a;110,300,84,162,s,1,1,54,s;194,300,102,144,d,2,0,46,w,#7d333d;296,300,88,128,b,0,1,12,,#296e75;384,300,78,152,d,1,1,36',
  'awning-left|aw|60|248|recolor,pattern:stall awning turned checkered|72,18;awning-right|aw|340|248|recolor,tilted|68,18;|bn|245|196|count,extra|96,5;|fl|152|84;|fn|186|336;|br|84|326||2;|fp|288|316|swapped,resized;merchant|tf|360|344||watchmaker,#c43e4c;bird|ex|246|108||bird;window-center|wn|245|204||hourglass/cat/28/32;window-right|wn|340|202||plant/owl/24/28;lamp-left|sl|126|344||64;lamp-right|sl|316|346||62;|sg|152|246||cup;|mn|418|50;|cn|312|48;|ch|432|132||2;|tr|438|332|fireflies|oak,0',
  { drawMidDecor(c, p, n, { winRow }) { winRow(124, 174, 2, 34, [true, true]); winRow(398, 180, 2, 28, [false, true]); } }, 'spice',
);
