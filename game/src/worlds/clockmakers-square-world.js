import { assembleWorldBlueprint } from '../props/storybook-scene-builders.js';

export function composeClockmakersSquare(ed = 0) {
  return assembleWorldBlueprint(
    'clockmakers-square', ed, [74, 50, 222, 0.4, 109], [294, 0, 320, 'cobble'],
    '14,296,98,144,g,0,0,44,tb,#7d4128;112,296,88,126,m,1,1,32,s,#3b647d;200,296,84,194,s,0,1,60,sw,#6b3b24;284,296,92,140,g,2,0,46,tb,#6b3c2c;376,296,84,156,m,1,0,36,t,#3b5870',
    `|wv|${64 + (ed === 1 ? 4 : 0)}|98|missing:rooftop weathervane missing,flipped,tilted;|bn|154|166|count:bunting flags: 5 to 3,extra,recolor|92,5;bakery-awning|aw|64|248|recolor:guildhouse awning recoloured,pattern,tilted|72,18;tower-dial|cf|242|144|resized,flipped,sign-glow|21;|fn|162|336|moved:cobble fountain shifted right,missing;bench-right|fn|302|350|recolor,moved|bench;|fp|112|312|swapped:flowerpot swapped for birdcage,tilted,recolor;|br|268|314|swapped,count,resized|2;baker|tf|82|352|flipped,recolor,swapped|baker,#d44c3c;extra-bird|ex|208|108||bird;|fl|330|104;attic-window|wn|330|188|silhouette:attic cat -> hourglass,window-lit|cat/hourglass/28/32;left-window|wn|64|188||owl/plant/26/30;east-window|wn|418|226|window-lit:bookshop window lit at night|books/cat/26/30/0;streetlamp-right|sl|368|348|lamp-out:east streetlamp stays dark|66;|sg|330|252|sign-glow,tilted|clock;|mn|418|48|moon-phase:crescent moon turned full|17;|cn|354|48|constellation:extra stars in constellation|26;|ch|440|114|chimney-sparks,tilted|2;|tr|436|340||oak,0,-36`,
    {
      drawMidDecor(ctx, pal, ng, { pen, winRow, garland }) {
        winRow(126, 200, 2, 34, [true, false]); winRow(390, 166, 2, 32, [false, true]);
        pen.rect(212, 194, 60, 10, pen.tone('#3c4361', '#e0caa0'), 1.6); pen.circ(242, 42, 6, '#f2c864', 1.6); pen.poly([[242, 36], [242, 22], [242, 36]], '#1b1411', 2);
        garland(282, 378, 162, 13, 6); garland(18, 114, 164, 10, 5);
        for (const x of [26, 134, 214, 318, 404]) { pen.rect(x, 294, 6, 12, pen.tone('#3d4561', '#7a7066'), 1.4); pen.circ(x + 3, 293, 3.2, pen.tone('#c99b44', '#e0b85c'), 1.2); }
      },
      drawFrontDecor(ctx, pal, ng, { pen }) {
        pen.rect(28, 348, 22, 4, pen.tone('#4f4048', '#8c5332'), 1.4); pen.rect(38, 326, 3, 36, '#292e3d', 1.3);
        pen.poly([[16, 330], [39, 314], [62, 330]], pen.tone('#6e3242', '#d4453c'), 1.7); pen.poly([[30, 330], [39, 314], [49, 330]], pen.tone('#827e96', '#fbf3de'), 1.2);
        pen.rect(214, 336, 34, 16, pen.tone('#594038', '#a86538'), 1.7);
        const wh = pen.tone('#3d3338', '#6b4328');
        pen.circ(224, 340, 5, pen.tone('#b5873f', '#e8b34a'), 1.2); pen.circ(236, 339, 5.5, pen.tone('#b5873f', '#f0bf54'), 1.2);
        pen.circ(222, 354, 7, wh, 1.7); pen.circ(240, 354, 7, wh, 1.7); if (ng) pen.glow(230, 346, 22, 'rgba(255,204,92,.22)');
      },
    }, 'clock',
  );
}
