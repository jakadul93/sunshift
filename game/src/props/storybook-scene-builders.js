import { MUTATION_BY_ID } from '../spots/twenty-equinox-mutations.js';

const FOCUS_Y = { streetlamp: -50, chimney: -24, tree: -32 };
const WALLS = ['primary', 'secondary', 'accent']; const ROOFS = ['primary', 'secondary'];
const STYLES = { g: 'gable', m: 'mansard', s: 'spire', d: 'dome', p: 'pagoda', b: 'battlement' };
const TYPES = Object.fromEntries('wv:weathervane,bn:bunting,aw:awning,cf:clock-face,fn:fountain,fp:flowerpot,br:barrels,tf:townsfolk,ex:extra-detail,fl:tower-flag,wn:window,sl:streetlamp,sg:signboard,mn:moon,cn:constellation,ch:chimney,tr:tree,bt:boat,rf:reflection,bc:beacon,wm:windmill-sails'.split(',').map((s) => s.split(':')));
const DEF_MUT = Object.fromEntries('moon|moon-phase;constellation|constellation;reflection|reflection;beacon|beacon-beam;streetlamp|lamp-out;chimney|chimney-sparks;window|window-lit,silhouette;awning|recolor,pattern;bunting|count,recolor;barrels|swapped,count;flowerpot|swapped,tilted;weathervane|missing,tilted;tower-flag|flipped,missing;fountain|moved,missing;signboard|sign-glow;tree|fireflies,resized;extra-detail|extra;clock-face|resized,flipped;boat|flipped,pattern;townsfolk|flipped,recolor;windmill-sails|tilted,count,recolor'.split(';').map((s) => s.split('|')));

export function decodeBuildingTuple(row) {
  const [l, by, w, h, st, wi, ri, rh = 38, fl = '', door = ''] = typeof row === 'string' ? row.split(',') : row;
  const spec = { left: +l, bottomY: +by, width: +w, height: +h, style: STYLES[st] || st, wallTone: WALLS[+wi] || 'primary', roofTone: ROOFS[+ri] || 'primary', roofHeight: +rh || 38 };
  if (fl.includes('t')) spec.timberFrame = true; if (fl.includes('s')) spec.stoneCourses = true; if (fl.includes('b')) spec.balconyY = +by - 76;
  if (door) spec.door = { offsetRatio: 0.5, width: fl.includes('w') ? 28 : 23, height: fl.includes('w') ? 40 : 35, color: door };
  return spec;
}

export function decodePropTuple(row, pfx = '') {
  const [rid, rtp, ax, ay, ms = '', raw = ''] = typeof row === 'string' ? row.split('|') : row;
  const propType = TYPES[rtp] || rtp; const base = rid || propType;
  const id = pfx && !base.startsWith(`${pfx}-`) ? `${pfx}-${base}` : base;
  const supportedMutations = (ms || DEF_MUT[propType] || 'recolor').split(',').map((e) => { const [kindId, cap] = e.split(':'); const m = MUTATION_BY_ID[kindId]; return { kindId, phase: m ? m.phase : 'day', caption: cap || m?.hintVerb || kindId }; });
  const ex = unpackExtras(propType, raw);
  return { id, propType, anchorX: +ax, anchorY: +ay, focusOffsetY: ex.focusOffsetY ?? FOCUS_Y[propType] ?? 0, hitRadius: ex.hitRadius || 23, supportedMutations, ...ex };
}

function unpackExtras(tp, raw) {
  if (!raw) return {}; if (typeof raw === 'object' && !Array.isArray(raw)) return raw;
  const p = Array.isArray(raw) ? raw : String(raw).split(',');
  if (tp === 'window') { const [silhouette, altSilhouette, w, h, dk] = String(raw).split('/'); return { silhouette, altSilhouette, width: +w || 26, height: +h || 30, defaultLit: dk !== '0' }; }
  if (tp === 'awning') return { width: +p[0], height: +p[1] || 18 };
  if (tp === 'bunting') return { span: +p[0], flagCount: +p[1] || 5 };
  if (tp === 'streetlamp') return { height: +raw || 60, ...(+raw >= 65 ? { focusOffsetY: -56 } : {}) };
  if (tp === 'boat') return { hullColor: p[0], hasSail: p[1] === '1' || p[1] === true };
  if (tp === 'townsfolk') return { role: p[0], coatColor: p[1] };
  if (tp === 'tree') return { treeShape: p[0], defaultFireflies: p[1] === '1' || p[1] === true, ...(p[2] ? { focusOffsetY: +p[2] } : {}) };
  if (tp === 'clock-face' || tp === 'moon') return { radius: +raw || 18 };
  if (tp === 'constellation' || tp === 'beacon' || tp === 'windmill-sails') return { hitRadius: +raw || 26 };
  if (tp === 'barrels') return { count: +raw || 2 };
  if (tp === 'signboard') return { emblem: String(raw) };
  if (tp === 'fountain') return { subType: String(raw) };
  if (tp === 'extra-detail') return { extraType: String(raw), defaultHidden: true };
  if (tp === 'chimney') return { pots: +raw || 2, focusOffsetY: -28 };
  return {};
}

export const assembleWorldBlueprint = (worldId, ed, [sunX, sunY, horizonY, hb, sb], [groundY, hw, wy, st], bSpec, pSpec, hooks = {}, pfx = '') => ({
  worldId, sky: { sunX, sunY, horizonY, hillOffset: hb + ed, starSeed: sb + ed * 17 },
  ground: { groundY, hasWater: Boolean(hw), waterY: wy || 320, surfaceType: st || 'cobble' },
  buildings: (typeof bSpec === 'string' ? bSpec.split(';') : bSpec).map(decodeBuildingTuple),
  mutableProps: (typeof pSpec === 'string' ? pSpec.split(';') : pSpec).map((r) => decodePropTuple(r, pfx)), ...hooks,
});
