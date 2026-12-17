/** Curated gouache daylight harmonies for all 12 Storybook Worlds. */
export const WORLD_PALETTE_IDS = 'clockmakers-square,canal-bookbinders,lighthouse-pier,alpine-cable-town,spice-bazaar,steam-viaduct,glasshouse-gardens,rooftop-observatory,windmill-ridge,floating-night-market,castle-bakery,moon-tide-harbour'.split(',');
export const PALETTE_FIELD_KEYS = 'skyTop,skyMid,skyHorizon,hillFar,hillNear,wallPrimary,wallSecondary,wallAccent,roofPrimary,roofSecondary,roofShade,groundTop,groundDeep,waterTop,foliageLight,foliageShade,awningA,awningB,awningAlt'.split(',');
const unpack = (hex) => Object.fromEntries(PALETTE_FIELD_KEYS.map((k, i) => [k, '#' + hex.slice(i * 6, i * 6 + 6)]));
const DAY_ROWS = [
  '5ca9e69cd0f2f8e6bd7d9db85e8868f6e7c6e8c499d99672c6573b3b647d8c3723cdb89aa68d6f4e9fc069a8533d7438d4453cfbf3de2b8a82',
  '4c99d996ccf0fae2c08aa4c26c8d7af4d8b3e6a88cf2e8cdb850389c43307d3020d3c2a4a795783f96ad5fa354396d382d729cfaf1dcc95c38',
  '438fd48ec7eff6ebd27697b5567c6af7f2e4d8e3e8e7c08ec84237385f7a8a2b23b792688c69453184b85a9957376b3bc94139f9f3e3e0a02b',
  '4d92d9a9d3f5eef4fa9eb8d6d9e7f4f6efe0d9b589c993644d657d9c4c392e4154eaf1f8bfd0e2569ec23c7a5724523bbd3f3bf7f3e82e6f9e',
  'e38c46f2be72fce8b8c98e62b07249f5d9a6e5a76ed984562c7e8cd49a2a1d5461dbb47fb389563c96a1699945426b2cc43e4cfae7b62d828c',
  '5a9fd6a2cde8f5e4bf7b998758825ad8ccb8c79573e6d7bd4a5a6ead4b39313d4d8aa668617d474c94b0659e4c3d6e34b84237f5ecd43b6d8c',
  '58a8dc9cd9eceaf7d97fa88e5c9164e4f2edf2e6cfc4e0d83e857768a694285c527cb0635280414daeb85eb0542f6e392f826df8f5e6d46c4e',
  '5688cc9eb6e6f7d9bd7984ad5a658cecdcc4d8b796c69d854d5d82b55644323e599c8f887568624e78a66a96594266398c4469f7ecd8c9882c',
  '4e9be09fd1f5faf0c888ad76a3bd5cf5ead1d9b584c9835bb84f357d563c7d3422d4ba68a68d435099ba6ca84d407031c75a32faf1d83b7d64',
  '4f9ac791c9dbfae0b86d999e4d7d78f2dfb8d9a473c45b472e6170a83c341d404aa37850785435388a96589e5c32693cc93838fae9c32b827d',
  '5399dba0cef0f9e6c4849eb5699163e8dec8d6c2a3cfa17c3e628cbd4d3b284261c4b19399866b4c96b868a3503d6e35c94b38fcf2d9396d9c',
  '4688c98ec0e8f5e2c1708fa853737df2e3c4d9aa7d9eb6c23c5f78ba4c3b274052baa88f8f7d672f7fa35c995736693a2f6f91f7eed8c96236',
];
export const DAYLIGHT_WORLD_PALETTES = Object.fromEntries(WORLD_PALETTE_IDS.map((id, i) => [id, unpack(DAY_ROWS[i])]));
export const getDaylightPalette = (id) => DAYLIGHT_WORLD_PALETTES[id] || DAYLIGHT_WORLD_PALETTES['clockmakers-square'];
