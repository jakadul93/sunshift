import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeWindmillRidge = (ed = 0) => assembleWorldBlueprint(
  'windmill-ridge', ed, [82, 50, 230, 9.6, 919], [298, 0, 320, 'cobble'],
  '20,300,102,120,g,0,0,42,t,#784428;334,300,112,132,g,1,1,44,sb,#6b3b24',
  'sails|wm|228|152|tilted:windmill sails turned sharply,count,recolor|28;|wv|70|128|missing,flipped;|aw|390|252||74,18;|bn|148|196||86,5;|br|156|320||2;|fp|390|216;miller|tf|284|344||baker,#c75a32;bench|fn|98|346|moved,recolor|bench;tree-left|tr|46|334||oak,0;tree-right|tr|444|330|fireflies,missing|pine,1;bird|ex|390|120||bird;window-tower|wn|228|244||cat/owl/26/30;window-east|wn|390|194||books/hourglass/26/28;lamp-left|sl|184|344||62;lamp-right|sl|330|344||62;|sg|70|254||cup;|mn|416|48;|cn|318|48;|ch|102|162||2',
  { drawMidDecor(c, p, n, { pen, winRow }) { winRow(38, 212, 2, 38, [true, false]); pen.poly([[190, 300], [204, 140], [252, 140], [266, 300]], p.wallPrimary, 2.2); pen.poly([[200, 140], [228, 102], [256, 140]], p.roofPrimary, 2.2); } }, 'mill',
);
