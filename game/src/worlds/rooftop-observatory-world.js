import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeRooftopObservatory = (ed = 0) => assembleWorldBlueprint(
  'rooftop-observatory', ed, [78, 50, 228, 8.5, 829], [302, 0, 320, 'cobble'],
  '14,304,96,150,m,0,0,36,sb;110,304,110,162,d,1,1,50,w,#3b4a70;220,304,88,136,g,2,0,40,t;308,304,148,146,m,0,1,38,b,#5c3448',
  '|bc|165|96;clock|cf|165|186||19;|wv|264|118;|aw|382|254||78,18;|bn|264|204|count,extra|90,5;|fl|62|108|flipped,recolor;|fp|62|218;|br|254|320|swapped,moved|2;astronomer|tf|114|344|flipped,swapped|watchmaker,#7a3d61;bench|fn|344|346|recolor,missing|bench;window-left|wn|62|190||owl/cat/26/30;window-mid|wn|264|244||hourglass/books/26/30;lamp-left|sl|184|348||64;lamp-right|sl|432|344||60;|sg|62|262||clock;|mn|416|48;stars|cn|314|46;|ch|428|122||2',
  { drawMidDecor(c, p, n, { pen, winRow }) { winRow(326, 180, 3, 38, [true, false, true]); pen.poly([[184, 118], [218, 86], [226, 94], [192, 126]], pen.tone('#c99b44', '#e0a938')); pen.rect(152, 138, 26, 8, pen.tone('#3d486e', '#d6c8ad'), 1.5); } }, 'obs',
);
