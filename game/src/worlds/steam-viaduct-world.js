import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export const composeSteamViaduct = (ed = 0) => assembleWorldBlueprint(
  'steam-viaduct', ed, [80, 52, 236, 6.3, 641], [288, 1, 314, 'cobble'],
  '16,290,92,146,g,1,0,38,s,#6b3b28;356,290,102,152,m,0,1,34,t,#3b5870',
  '|ch|150|146|chimney-sparks,tilted|1;|cf|62|176|resized,flipped,sign-glow|17;|aw|406|242||72,17;|fl|62|102;|bn|234|204||96,5;|bt|144|350|flipped,recolor|#bd4a3b,1;|rf|306|348;|br|118|292||2;|tr|234|294||oak,0;guard|tf|344|296|flipped,swapped|watchmaker,#3b6d8c;|fp|446|292|tilted,missing;window-left|wn|62|222||cat/hourglass/26/30;window-right|wn|406|204||books/owl/26/30;lamp-left|sl|98|300||58;lamp-right|sl|364|300||58;|mn|416|48;|cn|292|46;|sg|406|262||clock',
  {
    drawBackDecor(c, p, n, { pen, bridge }) { pen.rect(96, 174, 276, 16, pen.tone('#4d5570', '#d6c8ad'), 2); for (const ax of [146, 234, 322]) bridge(ax, 286, 84, 92); pen.rect(134, 148, 64, 26, pen.tone('#5c2a36', '#bd4538'), 1.9); for (const cx of [204, 264]) pen.rect(cx, 150, 54, 24, pen.tone('#2b4766', '#3d6d91')); for (const wx of [212, 230, 272, 290, 304]) pen.rect(wx, 155, 10, 10, pen.tone('#ffdb70', '#d9f0fa'), 1.2); for (let wx = 146; wx <= 308; wx += 24) pen.circ(wx, 174, 5.5, '#d9a438', 1.4); },
    drawMidDecor(c, p, n, { winRow }) { winRow(368, 174, 2, 36, [true, true]); },
  }, 'viaduct',
);
