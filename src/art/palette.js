// One palette for every sprite and scene, so the whole game shares a look.
// Muted on purpose: an 8-bit feel without the harsh C64 contrast.
export const C = Object.freeze({
  ink: '#151223',
  night: '#0f1a2e',

  skin: '#e2ab80',
  skinShade: '#b97f58',
  skinPale: '#ecc3a0',
  skinLight: '#f0c49c',
  fur: '#6e4e34',
  furLight: '#9a7452',

  white: '#f1ece0',
  cloth: '#d9d2c3',
  clothShade: '#aaa293',
  grey: '#8b8f9c',
  steel: '#b8c0cc',
  steelShade: '#7b8494',

  beardRed: '#c4482c',
  beardRedDark: '#8c2c1b',
  beardRedLight: '#e2703f',
  beardWhite: '#e6e2da',
  beardWhiteShade: '#b9b4ab',
  hairBlack: '#2b2128',

  blue: '#3c76c2',
  blueDark: '#24497f',
  blueLight: '#8db6e8',
  red: '#c64a45',
  redDark: '#842d30',
  redLight: '#e8857c',
  gold: '#e3b54f',
  goldDark: '#a77d2c',

  wood: '#8a5a36',
  woodDark: '#5c3a24',
  woodLight: '#b07a4b',
  sail: '#efe7d2',
  sailShade: '#c9bfa6',

  sea: '#1f4a78',
  seaDeep: '#173a60',
  seaLight: '#3f74a8',
  foam: '#d8e8f2',
  sky: '#88b3d6',
  skyLight: '#b8d4ea',
  dusk: '#e3a46b',
  sun: '#f4d27a',
  smoke: '#d6d1c7',
  smokeDark: '#9d978d',
  fire: '#f08a3c',
  fireLight: '#ffd36a',
  mouth: '#4a1a1a',
});

export const SIDE_COLORS = Object.freeze({
  blue: { main: C.blue, dark: C.blueDark, light: C.blueLight },
  red: { main: C.red, dark: C.redDark, light: C.redLight },
});
