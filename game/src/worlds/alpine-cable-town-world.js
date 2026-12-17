import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeAlpineCableTown = (ed = 0) => assembleWorldBlueprint(
  'alpine-cable-town', ed, [82, 50, 222, 4.1, 409], [298, 0, 320, 'cobble'],
  '16,300,100,132,g,0,0,46,tb,#6e3d28;122,300,92,154,s,1,1,54,t,#395570;264,300,96,138,g,0,0,48,tb,#7a422b;362,300,94,124,g,2,1,42,,#3c5c75',
  '|cf|168|186|resized,flipped,sign-glow|18;|wv|66|118;|aw|66|254||70,17;|bn|238|196||84,5;pine-left|tr|238|318||pine,0;pine-right|tr|444|334|fireflies,missing|pine,1;|br|132|330|swapped,moved|2;bench|fn|294|344|recolor,moved|bench;|fp|312|218;baker|tf|88|346||baker,#bd3f3b;window-left|wn|66|198||cat/books/26/28;window-right|wn|312|194||owl/hourglass/26/30;lamp|sl|204|346||64;lamp-east|sl|376|342||60;|sg|312|254||cup;|mn|416|48;|cn|322|48;|ch|418|126||2',
  {
    drawBackDecor(c, p, n, { pen }) { pen.poly([[180, 224], [250, 96], [326, 224]], pen.tone('#2a416e', '#bfd4eb'), 2); pen.poly([[224, 144], [250, 96], [278, 144], [262, 136], [250, 148], [238, 136]], pen.tone('#7b93ba', '#fff'), 1.4); pen.segs([[0, 128, 472, 74]]); pen.rect(212, 102, 34, 24, pen.tone('#7a2c38', '#d4423b')); for (const wx of [217, 231]) pen.rect(wx, 107, 10, 10, pen.tone('#ffdb70', '#d6f0ff'), 1.2); },
    drawMidDecor(c, p, n, { winRow }) { winRow(376, 206, 2, 34, [true, false]); },
  }, 'alpine',
);
