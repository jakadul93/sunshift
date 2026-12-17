import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeCastleBakery = (ed = 0) => assembleWorldBlueprint(
  'castle-bakery', ed, [80, 50, 224, 11.8, 1129], [300, 0, 320, 'cobble'],
  '16,302,88,168,s,0,0,54,s,#6b3e26;104,302,122,138,b,1,0,12,sw,#593320;226,302,106,144,g,2,1,42,tb,#7a422b;332,302,124,164,s,0,0,52,s,#3b5878',
  '|cf|60|184||18;flag-left|fl|60|74|flipped,recolor;flag-right|fl|394|78|missing,resized;|bn|166|176||100,5;|aw|278|252||74,18;|fn|166|336;|br|98|320||2;|fp|278|214;baker|tf|324|344|flipped,swapped|baker,#c94b38;bird|ex|278|112||bird;window-mid|wn|278|192||cat/books/26/28;window-right|wn|394|222||owl/hourglass/28/30;lamp-left|sl|118|344||62;lamp-right|sl|374|344||62;|sg|60|244||cup;|mn|226|48;|cn|136|48;|ch|312|146||2;|tr|444|334|fireflies|oak,0',
  { drawMidDecor(c, p, n, { winRow }) { winRow(122, 198, 3, 32, [true, true, false]); winRow(348, 174, 2, 42, [false, true]); } }, 'castle',
);
