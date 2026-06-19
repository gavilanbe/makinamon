// MAKINAMON - pixel art estilo Game Boy Color (Oro/Plata)
// Sprites definidos como arrays de strings; cada char es un color de la paleta.

'use strict';

function makeSprite(rows, pal, scale) {
  scale = scale || 1;
  const h = rows.length;
  const w = Math.max.apply(null, rows.map(r => r.length));
  const c = document.createElement('canvas');
  c.width = w * scale; c.height = h * scale;
  const x = c.getContext('2d');
  for (let j = 0; j < h; j++) {
    const row = rows[j];
    for (let i = 0; i < row.length; i++) {
      const col = pal[row[i]];
      if (!col) continue;
      x.fillStyle = col;
      x.fillRect(i * scale, j * scale, scale, scale);
    }
  }
  return c;
}

function mirrorSprite(src) {
  const c = document.createElement('canvas');
  c.width = src.width; c.height = src.height;
  const x = c.getContext('2d');
  x.translate(src.width, 0);
  x.scale(-1, 1);
  x.drawImage(src, 0, 0);
  return c;
}

// ---------- PALETAS ----------
const PAL_PLAYER = {
  k: '#181820', r: '#d83828', R: '#9c2018', f: '#f8c890',
  b: '#3858a8', w: '#f8f8f8', h: '#5c4028', n: '#6a4828'
};
const PAL_PROF = {
  k: '#181820', g: '#b0b0b8', f: '#f8c890', w: '#f0f0e8',
  W: '#c8c8c0', d: '#484858', a: '#70b8d8'
};

// ---------- JUGADOR (16x16) ----------
const ART_P_DOWN0 = [
  '................',
  '....kkkkkkkk....',
  '...krrrrrrrrk...',
  '..krrrrrrrrRRk..',
  '..krrrrrrrrRRk..',
  '..kkkkkkkkkkkk..',
  '..khhffffffhhk..',
  '..kffkffffkffk..',
  '...kffffffffk...',
  '..kkrrrrrrRRkk..',
  '.kfkrrrrrrRRkfk.',
  '.kkkrrrrrrRRkkk.',
  '...krrrrrrRRk...',
  '...kbbbkkbbbk...',
  '...kbbk..kbbk...',
  '...knnk..knnk...'
];
const ART_P_DOWN1 = [
  '................',
  '....kkkkkkkk....',
  '...krrrrrrrrk...',
  '..krrrrrrrrRRk..',
  '..krrrrrrrrRRk..',
  '..kkkkkkkkkkkk..',
  '..khhffffffhhk..',
  '..kffkffffkffk..',
  '...kffffffffk...',
  '..kkrrrrrrRRkk..',
  '.kfkrrrrrrRRkfk.',
  '.kkkrrrrrrRRkkk.',
  '...krrrrrrRRk...',
  '...kbbbkkbbk....',
  '...kbbk.knnk....',
  '...knnk..kk.....'
];
const ART_P_UP0 = [
  '................',
  '....kkkkkkkk....',
  '...krrrrrrrrk...',
  '..krrrrrrrrRRk..',
  '..krrrrrrrrRRk..',
  '..kkkkkkkkkkkk..',
  '..khhhhhhhhhhk..',
  '..khhhhhhhhhhk..',
  '...khhhhhhhhk...',
  '..kkrrrrrrRRkk..',
  '.kfkrrrrrrRRkfk.',
  '.kkkrrrrrrRRkkk.',
  '...krrrrrrRRk...',
  '...kbbbkkbbbk...',
  '...kbbk..kbbk...',
  '...knnk..knnk...'
];
const ART_P_UP1 = [
  '................',
  '....kkkkkkkk....',
  '...krrrrrrrrk...',
  '..krrrrrrrrRRk..',
  '..krrrrrrrrRRk..',
  '..kkkkkkkkkkkk..',
  '..khhhhhhhhhhk..',
  '..khhhhhhhhhhk..',
  '...khhhhhhhhk...',
  '..kkrrrrrrRRkk..',
  '.kfkrrrrrrRRkfk.',
  '.kkkrrrrrrRRkkk.',
  '...krrrrrrRRk...',
  '...kbbkkbbbk....',
  '....knk.kbbk....',
  '....kk..knnk....'
];
// mirando a la IZQUIERDA (se refleja para derecha)
const ART_P_SIDE0 = [
  '................',
  '....kkkkkkkk....',
  '...krrrrrrrrk...',
  '..krrrrrrrrrrk..',
  '.kkrrrrrrrrRRk..',
  '.kkkkkkkkkkkkk..',
  '..kffffhhhhhk...',
  '..kfkfffhhhhk...',
  '...kffffhhhk....',
  '..kkrrrrrrRRk...',
  '..kfkrrrrrRkk...',
  '..kkkrrrrrRRk...',
  '...krrrrrrRk....',
  '...kbbbbbbk.....',
  '...kbbkkbbk.....',
  '...knnk.knnk....'
];
const ART_P_SIDE1 = [
  '................',
  '....kkkkkkkk....',
  '...krrrrrrrrk...',
  '..krrrrrrrrrrk..',
  '.kkrrrrrrrrRRk..',
  '.kkkkkkkkkkkkk..',
  '..kffffhhhhhk...',
  '..kfkfffhhhhk...',
  '...kffffhhhk....',
  '..kkrrrrrrRRk...',
  '..kfkrrrrrRkk...',
  '..kkkrrrrrRRk...',
  '..kbbbbbbbk.....',
  '..kbbk..kbbk....',
  '..knnk...knnk...'
];

// ---------- PROFESOR BIELA (16x16, mirando abajo) ----------
const ART_PROF = [
  '................',
  '....kkkkkkkk....',
  '...kggggggggk...',
  '..kggggggggggk..',
  '..kggkkkkkkggk..',
  '..kgkffffffkgk..',
  '..kfkaaffaakfk..',
  '..kffffffffffk..',
  '...kffffffffk...',
  '..kkwwwwwwwwkk..',
  '.kfkwwwwwwwwkfk.',
  '.kkkwwwwwwWWkkk.',
  '...kwwwwwwWWk...',
  '...kwwwkkwwwk...',
  '...kddk..kddk...',
  '...kkk....kkk...'
];

// ---------- MAKINAMON (40x40, tamano nativo de combate) ----------
const PAL_FLAMOTOR = {
  k: '#14141c', d: '#50505c', g: '#8c8c98', l: '#c4c4cc',
  r: '#d83020', o: '#f87818', y: '#f8d850', e: '#601410', w: '#f8f8f8'
};
const ART_FLAMOTOR = [
  '...................yy...................',
  '..................yyyy..................',
  '.................yyooyy.................',
  '................yooooooy................',
  '...............yoorrrrooy...............',
  '...............yorrrrrroy...............',
  '................yorrrroy................',
  '.................yrrrry.................',
  '..................krrk..................',
  '.............kkkkkkkkkkkkkk.............',
  '.............kddddddddddddk.............',
  '.............kddddddddddddk.............',
  '............kkkkkkkkkkkkkkkk............',
  '..........kkllllllllllllllllkk..........',
  '.........kllllllllllllllllllllk.........',
  '........kllkkkkkllllllllkkkkkllk........',
  '........klllkwwkllllllllkwwklllk........',
  '........klllkwkkllllllllkkwklllk........',
  '.....kddkllllllllllllllllllllllkddk.....',
  '.....kddkllllkkkkkkkkkkkkkkllllkddk.....',
  '.....kddkllllkeeeeeeeeeeeekllllkddk.....',
  '.....kddkllllkeoyyyyyyyyoekllllkddk.....',
  '.....kkkkllllkeeeeeeeeeeeekllllkkkk.....',
  '........kllllkeoyyyyyyyyoekllllk........',
  '........kllllkeeeeeeeeeeeekllllk........',
  '........kllllkeoyyyyyyyyoekllllk........',
  '........kllllkeeeeeeeeeeeekllllk........',
  '........kllllkkkkkkkkkkkkkkllllk........',
  '........klldlllldllllldlllldlllk........',
  '........kllllllllllllllllllllllk........',
  '.........kgggggggggggggggggggik.........',
  '..........kkggggggggggggggggkk..........',
  '............kkkkkkkkkkkkkkkk............',
  '............kggk........kggk............',
  '............kggk........kggk............',
  '...........kggggk......kggggk...........',
  '...........kkkkkk......kkkkkk...........'
];

const PAL_AQUABOT = {
  k: '#14141c', b: '#3870d8', B: '#24489c', c: '#78c8f0',
  x: '#a8d8f8', w: '#f8f8f8', A: '#142850', g: '#9098a0', d: '#585c64'
};
const ART_AQUABOT = [
  '...................k....................',
  '..................kck...................',
  '.................kcwck..................',
  '.................kccck..................',
  '..................kkk...................',
  '...................d....................',
  '...................d....................',
  '................kkkkkkkk................',
  '.............kkbbbbbbbbbbkk.............',
  '...........kkbbbbbbbbbbbbbbkk...........',
  '..........kbbbbbbbbbbbbbbbbbbk..........',
  '.........kbxxbbbbbbbbbbbbbbbbbk.........',
  '........kbxbbbbbbbbbbbbbbbbbbbbk........',
  '........kbbkkkkkkkkkkkkkkkkkkbbk........',
  '.......kbbbkAAAAAAAAAAAAAAAAkbbbk.......',
  '.......kbbbkwwAAAccAAAAccAAAkbbbk.......',
  '.......kbbbkwAAAAccAAAAccAAAkbbbk.......',
  '.......kbbbkAAAAAAAAAAAAAAAAkbbbk.......',
  '.......kbbbkkkkkkkkkkkkkkkkkkbbbk.......',
  '..kbbk.kbbbbbbbbbbbbbbbbbbbbbbbbk.kbbk..',
  '..kbbk.kbbbbbbbbbbbbbbbbbbbbbbbbk.kbbk..',
  '..kbbk.kbbbbbbbbbbbbbbbbbbbbbbbbk.kbbk..',
  '..kbbk.kBBBBBBBBBBBBBBBBBBBBBBBBk.kbbk..',
  '..kBBk.kBdBBBBBdBBBBBdBBBBBdBBBBk.kBBk..',
  '..kBBk.kBBBBBBBBBBBBBBBBBBBBBBBBk.kBBk..',
  '..kkkk.kbbbbbbbbbkggggkbbbbbbbbbk.kkkk..',
  '........kbbbbbbbbkgddgkbbbbbbbbk........',
  '........kbbbbbbbbkggggkbbbbbbbbk........',
  '........kbbbbbbbbkkkkkkbbbbbbbbk........',
  '.........kbbbbbbbbbbbbbbbbbbbbk.........',
  '..........kbbbbbbbbbbbbbbbbbbk..........',
  '...........kkbbbbbbbbbbbbbbkk...........',
  '.............kkbbbbbbbbbbkk.............',
  '................kkkkkkkk................',
  '.............kBBk......kBBk.............',
  '.............kBBk......kBBk.............',
  '.............kkkk......kkkk.............'
];

const PAL_VEGETRON = {
  k: '#14141c', g: '#48a040', G: '#2c6e28', l: '#88cc58',
  x: '#c0e890', n: '#8a5a30', N: '#5c3a1c', w: '#f8f8f8'
};
const ART_VEGETRON = [
  '...................GG...................',
  '...................GG...................',
  '............kkkk...GG...................',
  '..........kllllllllGG...................',
  '.........klllxllllkGGkkkk...............',
  '...........klllkk..GGkllllllk...........',
  '.............kk....GGklllxllk...........',
  '...................GG.kkllllk...........',
  '...................GG...kkkk............',
  '...............kkkkkkkkkk...............',
  '............kkggggggggggggkk............',
  '..........kkggggggggggggggggkk..........',
  '.........kggggxxggggggggggggggk.........',
  '........kgggxxgggggggggggggggggk........',
  '........kggkkkkkggggggggkkkkkggk........',
  '........kgggkwwkggggggggkwwkgggk........',
  '........kgggkwkkggggggggkkwkgggk........',
  '........kggggggggggggggggggggggk........',
  '...kggk.kggggggggggggggggggggggk.kggk...',
  '...kggk.kggggggggggggggggggggggk.kggk...',
  '...kggk.kggggkkkkkkkkkkkkkkggggk.kggk...',
  '...kggk.kggggkGGGGGGGGGGGGkggggk.kggk...',
  '...kkkk.kggggkGGllGGGGllGGkggggk.kkkk...',
  '........kggggkGGGGGGGGGGGGkggggk........',
  '........kggggkkkkkkkkkkkkkkggggk........',
  '........kggggggggggggggggggggggk........',
  '.........kggggggggggggggggggggk.........',
  '..........kkggggggggggggggggkk..........',
  '........kkkkkkkkkkkkkkkkkkkkkkkk........',
  '........knnnnnnnnnnnnnnnnnnnnnnk........',
  '........kNnnnnnnnnnnnnnnnnnnnnNk........',
  '.........knnnnnnnnnnnnnnnnnnnnk.........',
  '.........knnnnnnnnnnnnnnnnnnnnk.........',
  '..........knnnnnnnnnnnnnnnnnnk..........',
  '..........kNNnnnnnnnnnnnnnnNNk..........',
  '...........kNNNNNNNNNNNNNNNNk...........',
  '...........kkkkkkkkkkkkkkkkkk...........'
];

const PAL_TUERKIN = {
  k: '#14141c', g: '#9c9ca8', d: '#5c5c68', l: '#c8c8d4',
  A: '#26262e', w: '#f8f8f8', c: '#58e8d8'
};
const ART_TUERKIN = [
  '........................................',
  '........................................',
  '........................................',
  '........................................',
  '.............kkkkkkkkkkkkkk.............',
  '............kllllllllllllllk............',
  '...........kllllllllllllllllk...........',
  '..........kllgggggggggggggllk..........',
  '.........kggggggggggggggggggggk.........',
  '........kggggggggggggggggggggggk........',
  '.......kggggggggggggggggggggggggk.......',
  '.......kggggggkkkkkkkkkkkkggggggk.......',
  '.......kgggggkAAAAAAAAAAAAkgggggk.......',
  '....kg.kgggggkAAAAAAAAAAAAkgggggk.gk....',
  '....kg.kgggggkAkwwkAAkwwkAkgggggk.gk....',
  '....kg.kgggggkAkwkkAAkkwkAkgggggk.gk....',
  '....kk.kgggggkAAAAAAAAAAAAkgggggk.kk....',
  '.......kgggggkAAAAAAAAAAAAkgggggk.......',
  '.......kgggggkAAAccccccAAAkgggggk.......',
  '.......kgggggkAAAAAAAAAAAAkgggggk.......',
  '.......kggggggkkkkkkkkkkkkggggggk.......',
  '.......kggggggggggggggggggggggggk.......',
  '........kggggggggggggggggggggggk........',
  '.........kggggddddddddddddggggk.........',
  '..........kddddddddddddddddddk..........',
  '...........kddddddddddddddddk...........',
  '............kddddddddddddddk............',
  '.............kkkkkkkkkkkkkk.............',
  '................kggggggk................',
  '................kddggggk................',
  '................kggddggk................',
  '................kggggddk................',
  '................kddggggk................',
  '.................kddddk.................',
  '..................kddk..................',
  '...................kk...................'
];

const PAL_VOLTIN = {
  k: '#14141c', y: '#f0c818', Y: '#b08c10', g: '#9098a0',
  l: '#c8ccd4', d: '#585c64', w: '#f8f8f8', b: '#58c8f8'
};
const ART_VOLTIN = [
  '.................kkkkkk.................',
  '.................kggggk.................',
  '.................kggggk.................',
  '............kkkkkkkkkkkkkkkk............',
  '...........kllllllllllllllllk...........',
  '..........kllllllllllllllllllk..........',
  '..........kllllllllllllllllllk..........',
  '..........kkkkkkkkkkkkkkkkkkkk..........',
  '..........kyyyyyyyyyyyyyyyyyyk..........',
  '..........kyyyyyyyyyyyyyyyyyyk..........',
  '..........kyykkkkyyyyyykkkkyyk..........',
  '..........kyykwwkyyyyyykwwkyyk..........',
  '...bb.....kyykwkkyyyyyykkwkyyk.....bb...',
  '....bb....kyyyyyyyyyyyyyyyyyyk....bb....',
  '.....bb...kyyyykkkkkkkkkkyyyyk...bb.....',
  '....bb....kyyyykYYYYwwYYkyyyyk....bb....',
  '..........kyyyykYYYwwYYYkyyyyk..........',
  '..........kyyyykYYwwwwwYkyyyyk..........',
  '..........kyyyykYYYYwwYYkyyyyk..........',
  '..........kyyyykYYYwwYYYkyyyyk..........',
  '..........kyyyykYYYwYYYYkyyyyk..........',
  '..........kyyyykkkkkkkkkkyyyyk..........',
  '..........kyyyyyyyyyyyyyyyyYYk..........',
  '..........kyyyyyyyyyyyyyyyyYYk..........',
  '..........kkkkkkkkkkkkkkkkkkkk..........',
  '..........kggggggggggggggggggk..........',
  '..........kggggggggggggggggggk..........',
  '...........kggggggggggggggggk...........',
  '............kkkkkkkkkkkkkkkk............',
  '............kggk........kggk............',
  '............kkkk........kkkk............'
];

// ---------- ESPALDAS (24x24, escala x2 en combate) ----------
const ART_FLAMOTOR_BACK = [
  '...........yy...........',
  '..........yoy...........',
  '..........yrry..........',
  '...........yy...........',
  '..........kddk..........',
  '.......kkkkkkkkkk.......',
  '.....kkllllllllllkk.....',
  '....kllllllllllllllk....',
  '...kllllllllllllllllk...',
  '..klgggggggggggggggglk..',
  '..kgggggggggggggggggik..',
  '..kgdggggdggggdggggdgk..',
  '..kggggggggggggggggggk..',
  '..kggggggggggggggggggk..',
  '..kggggggggggggggggggk..',
  '..kgdggggdggggdggggdgk..',
  '..kggggggggggggggggggk..',
  '..kddddddddddddddddddk..',
  '...kdddddddddddddddik...',
  '....kddddddddddddddk....',
  '.....kkddddddddddkk.....',
  '.......kkkkkkkkkk.......'
];
const ART_AQUABOT_BACK = [
  '...........k............',
  '..........kck...........',
  '..........kck...........',
  '...........k............',
  '...........k............',
  '........kkkkkkkk........',
  '......kkbbbbbbbbkk......',
  '....kkbbbbbbbbbbbbkk....',
  '...kbbbbbbbbbbbbbbbbk...',
  '..kbbbbbbbbbbbbbbbbbbk..',
  '..kbbbbbbbbbbbbbbbbbbk..',
  '..kbbbbkkkkkkkkkkbbbbk..',
  '..kbbbbkBBBBBBBBkbbbbk..',
  '..kbbbbkBBBBBBBBkbbbbk..',
  '..kbbbbkkkkkkkkkkbbbbk..',
  '..kBBBBBBBBBBBBBBBBBBk..',
  '..kBBBBBBBBBBBBBBBBBBk..',
  '...kBBBBBBBBBBBBBBBBk...',
  '....kBBBBBBBBBBBBBBk....',
  '......kkBBBBBBBBkk......',
  '........kkkkkkkk........'
];
const ART_VEGETRON_BACK = [
  '.......kllk..kllk.......',
  '........klk..klk........',
  '...........GG...........',
  '...........GG...........',
  '........kkkkkkkk........',
  '......kkggggggggkk......',
  '....kkggggggggggggkk....',
  '...kggggggggggggggggk...',
  '..kggggggggggggggggggk..',
  '..kggggggggggggggggggk..',
  '..kggggkkkkkkkkkkggggk..',
  '..kggggkGGGGGGGGkggggk..',
  '..kggggkGGGGGGGGkggggk..',
  '..kggggkkkkkkkkkkggggk..',
  '..kggggggggggggggggggk..',
  '..kGGGGGGGGGGGGGGGGGGk..',
  '..kkkkkkkkkkkkkkkkkkkk..',
  '...knnnnnnnnnnnnnnnnk...',
  '...knnnnnnnnnnnnnnnnk...',
  '....kNNnnnnnnnnnnNNk....',
  '.....kkkkkkkkkkkkkk.....'
];

// ---------- TILES (16x16) ----------
const PAL_TILES = {
  k: '#181820',
  G: '#80c068',  // hierba clara
  g: '#58a048',  // hierba media
  D: '#2c6830',  // verde oscuro
  L: '#90cc68',  // hoja clara
  x: '#c0e890',  // hoja brillante
  n: '#885830',  // marron
  N: '#583818',  // marron oscuro
  p: '#e8d8a0',  // camino
  P: '#c8b078',  // camino oscuro
  r: '#c85038',  // tejado
  R: '#8c2c18',  // tejado oscuro
  w: '#f0e8c8',  // pared
  W: '#c8b890',  // pared sombra
  a: '#b8d8f0',  // cristal
  A: '#284878',  // cristal oscuro
  f: '#e8e8f0',  // suelo lab
  F: '#c0c0d0',  // suelo lab sombra
  y: '#f8d020',  // flor amarilla
  o: '#e85048',  // flor roja
  s: '#888898',  // metal
  S: '#505060',  // metal oscuro
  c: '#58e8d8',  // nucleo brillante
  b: '#5090d0',  // azul ventana
  e: '#f8f8f8'   // blanco
};

const ART_TILE_GRASS = [
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGgGGG',
  'GGgGGGGGGGGGGGGG',
  'GGGGGGGGgGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGgGGGGGGGGgG',
  'GGGGGGGGGGGGGGGG',
  'GgGGGGGGGGgGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGgGGGGGGGGG',
  'GGGGGGGGGGGGGgGG',
  'GGgGGGGGGGGGGGGG',
  'GGGGGGGGGgGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGgGGGGGGGgGGG',
  'GGGGGGGGGGGGGGGG'
];

const ART_TILE_TALLGRASS = [
  'GGGGGGGGGGGGGGGG',
  'GgGGGGGGGgGGGGGG',
  'DGGGDGGGDGGGDGGG',
  'DGGDDGDGDGGDDGDG',
  'DDGDDGDGDDGDDGDG',
  'GDDDDDDGGDDDDDDG',
  'GgDDDDgGGgDDDDgG',
  'GGgDDgGGGGgDDgGG',
  'DGGGDGGGDGGGDGGG',
  'DGGDDGDGDGGDDGDG',
  'DDGDDGDGDDGDDGDG',
  'GDDDDDDGGDDDDDDG',
  'GgDDDDgGGgDDDDgG',
  'GGgDDgGGGGgDDgGG',
  'GgGGGGgGGgGGGGgG',
  'GGGGGGGGGGGGGGGG'
];

const ART_TILE_TREE = [
  'GGGGGkkkkkkGGGGG',
  'GGGkkLLLLLLkkGGG',
  'GGkLxLLLLLLLLkGG',
  'GkLxxLLLLLLDLLkG',
  'GkLLLLLLDLLLLLkG',
  'kLLLDLLLLLLLDLLk',
  'kLDLLLLDLLLLLLLk',
  'kLLLLLLLLLDLLDLk',
  'GkDLLDLLLLLLLDkG',
  'GkkDDLDLLDLDDkkG',
  'GGkkDDDDDDDDkkGG',
  'GGGGkkkkkkkkGGGG',
  'GGGGGknnnnkGGGGG',
  'GGGGknnNNnkGGGGG',
  'GGGkknnnnnnkkGGG',
  'GGGkkkkkkkkkkGGG'
];

const ART_TILE_PATH = [
  'pppppppppppppppp',
  'ppppppPppppppppp',
  'pPpppppppppPpppp',
  'pppppppppppppppp',
  'ppppppppPppppppp',
  'pppPpppppppppppp',
  'pppppppppppppPpp',
  'pppppppppppppppp',
  'pPppppppPppppppp',
  'pppppppppppppppp',
  'ppppPppppppppPpp',
  'pppppppppppppppp',
  'pPpppppppPpppppp',
  'pppppppppppppppp',
  'ppppppPppppppppp',
  'pPpppppppppppPpp'
];

const ART_TILE_FLOWER_A = [
  'GGGGGGGGGGGGGGGG',
  'GGkokGGGGGGGGGGG',
  'GkoyokGGGGGGGGGG',
  'GGkokGGGGGGgGGGG',
  'GGGgGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGkykGGG',
  'GGgGGGGGGkyoykGG',
  'GGGGGGGGGGkykGGG',
  'GGGGGGGGGGGgGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGkykGGGGGGGGGGG',
  'GkyoykGGGGGGGGGG',
  'GGkykGGGGgGGGGGG',
  'GGGGGGGGGGGGGGGG'
];
const ART_TILE_FLOWER_B = [
  'GGGGGGGGGGGGGGGG',
  'GGkykGGGGGGGGGGG',
  'GkyoykGGGGGGGGGG',
  'GGkykGGGGGGgGGGG',
  'GGGgGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGkokGGG',
  'GGgGGGGGGkoyokGG',
  'GGGGGGGGGGkokGGG',
  'GGGGGGGGGGGgGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGkokGGGGGGGGGGG',
  'GkoyokGGGGGGGGGG',
  'GGkokGGGGgGGGGGG',
  'GGGGGGGGGGGGGGGG'
];

const ART_TILE_ROOF = [
  'kkkkkkkkkkkkkkkk',
  'rrrrrrrrrrrrrrrr',
  'rrrRrrrrrRrrrrRr',
  'RRRRRRRRRRRRRRRR',
  'rrrrrrrrrrrrrrrr',
  'rRrrrrRrrrrRrrrr',
  'RRRRRRRRRRRRRRRR',
  'rrrrrrrrrrrrrrrr',
  'rrrRrrrrrRrrrrRr',
  'RRRRRRRRRRRRRRRR',
  'rrrrrrrrrrrrrrrr',
  'rRrrrrRrrrrRrrrr',
  'RRRRRRRRRRRRRRRR',
  'rrrrrrrrrrrrrrrr',
  'rrrRrrrrrRrrrrRr',
  'kkkkkkkkkkkkkkkk'
];

const ART_TILE_WALL = [
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'WWWWWWWWWWWWWWWW',
  'wwwwwwwWwwwwwwwW',
  'wwwwwwwWwwwwwwwW',
  'wwwwwwwWwwwwwwwW',
  'wwwwwwwWwwwwwwwW',
  'WWWWWWWWWWWWWWWW',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'WWWWWWWWWWWWWWWW'
];

const ART_TILE_WINDOW = [
  'wwwWwwwwwwwWwwww',
  'wwwwwwwwwwwwwwww',
  'WWkkkkkkkkkkkWWW',
  'wwkbeabbbbbbkwww',
  'wwkbabbbbbbbkwww',
  'wwkbbbbbbbbbkwww',
  'WWkAAAAAAAAAkWWW',
  'wwkbbbbbbbbbkwww',
  'wwkbbbbbbbbbkwww',
  'wwkAAAAAAAAAkwww',
  'WWkkkkkkkkkkkWWW',
  'wwWWWWWWWWWWWwww',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'wwwWwwwwwwwWwwww',
  'WWWWWWWWWWWWWWWW'
];

const ART_TILE_DOOR = [
  'wwwWwwwwwwwWwwww',
  'wwkkkkkkkkkkkkww',
  'wwkNNNNNNNNNNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnynnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNnnnnnnnnNkww',
  'wwkNNNNNNNNNNkww',
  'wwkkkkkkkkkkkkww'
];

const ART_TILE_SIGN = [
  'GGGGGGGGGGGGGGGG',
  'GGkkkkkkkkkkkkGG',
  'GkNnnnnnnnnnnNkG',
  'GkNnNNnNNnNNnNkG',
  'GkNnnnnnnnnnnNkG',
  'GkNnNNnNNnNNnNkG',
  'GkNnnnnnnnnnnNkG',
  'GGkkkkkkkkkkkkGG',
  'GGGGGGknnkGGGGGG',
  'GGGGGGknnkGGGGGG',
  'GGGGGGknnkGGGGGG',
  'GGGGGGknnkGGGGGG',
  'GGGGGGkkkkGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGgGGGGGGgGGG',
  'GGGGGGGGGGGGGGGG'
];

const ART_TILE_LABFLOOR = [
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'FFFFFFFFFFFFFFFF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'fffffffFfffffffF',
  'FFFFFFFFFFFFFFFF'
];

const ART_TILE_SHELF = [
  'kkkkkkkkkkkkkkkk',
  'kNNNNNNNNNNNNNNk',
  'knnnnnnnnnnnnnnk',
  'knokbyoakbyokonk',
  'knokbyoakbyokonk',
  'knokbyoakbyokonk',
  'kNNNNNNNNNNNNNNk',
  'knnnnnnnnnnnnnnk',
  'knbokyaoakoybonk',
  'knbokyaoakoybonk',
  'knbokyaoakoybonk',
  'kNNNNNNNNNNNNNNk',
  'knnnnnnnnnnnnnnk',
  'knnnnnnnnnnnnnnk',
  'kNNNNNNNNNNNNNNk',
  'kkkkkkkkkkkkkkkk'
];

const ART_TILE_MACHINE = [
  'kkkkkkkkkkkkkkkk',
  'kssssssssssssssk',
  'ksSSSSSSSSSSSSsk',
  'ksSbbbbbbbbbbSsk',
  'ksSbebbbbbbbbSsk',
  'ksSbbbbbbbbbbSsk',
  'ksSSSSSSSSSSSSsk',
  'kssssssssssssssk',
  'ksoksyksokssyssk',
  'kssssssssssssssk',
  'ksSSSSsssSSSSssk',
  'ksSSSSsssSSSSssk',
  'kssssssssssssssk',
  'kSSSSSSSSSSSSSSk',
  'kSSSSSSSSSSSSSSk',
  'kkkkkkkkkkkkkkkk'
];

const ART_TILE_MAT = [
  'ffffffffffffffff',
  'fSSSSSSSSSSSSSSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSssssssssssssSf',
  'fSSSSSSSSSSSSSSf',
  'ffffffffffffffff'
];

// Pedestal con MAKINUCLEO: cupula de cristal + nucleo hexagonal brillante
const ART_TILE_CAPSULE = [
  'ffffkkkkkkkkffff',
  'ffkkaaaaaaaakkff',
  'fkaaeaaaaaaaaakf',
  'fkaaakkkkkkaaakf',
  'fkaakcccccckaakf',
  'fkaakccwwcckaakf',
  'fkaakccwwcckaakf',
  'fkaakcccccckaakf',
  'fkaaakkkkkkaaakf',
  'fkkaaaaaaaaaakkf',
  'ffkkkkkkkkkkkkff',
  'ffksssssssssskff',
  'fffksssssssskfff',
  'fffksSSSSSSskfff',
  'ffkkkkkkkkkkkkff',
  'ffffffffffffffff'
];

// ---------- CONSTRUCCION ----------
const SPR = {};
function buildSprites() {
  SPR.player = {
    down: [makeSprite(ART_P_DOWN0, PAL_PLAYER), makeSprite(ART_P_DOWN1, PAL_PLAYER),
           makeSprite(ART_P_DOWN0, PAL_PLAYER), mirrorSprite(makeSprite(ART_P_DOWN1, PAL_PLAYER))],
    up:   [makeSprite(ART_P_UP0, PAL_PLAYER), makeSprite(ART_P_UP1, PAL_PLAYER),
           makeSprite(ART_P_UP0, PAL_PLAYER), mirrorSprite(makeSprite(ART_P_UP1, PAL_PLAYER))],
    left: [makeSprite(ART_P_SIDE0, PAL_PLAYER), makeSprite(ART_P_SIDE1, PAL_PLAYER),
           makeSprite(ART_P_SIDE0, PAL_PLAYER), makeSprite(ART_P_SIDE1, PAL_PLAYER)],
    right:[]
  };
  SPR.player.right = SPR.player.left.map(mirrorSprite);
  SPR.prof = makeSprite(ART_PROF, PAL_PROF);

  SPR.mon = {
    FLAMOTOR: makeSprite(ART_FLAMOTOR, PAL_FLAMOTOR),
    AQUABOT:  makeSprite(ART_AQUABOT, PAL_AQUABOT),
    VEGETRON: makeSprite(ART_VEGETRON, PAL_VEGETRON),
    TUERKIN:  makeSprite(ART_TUERKIN, PAL_TUERKIN),
    VOLTIN:   makeSprite(ART_VOLTIN, PAL_VOLTIN)
  };
  // espaldas reales para los iniciales; reflejo solo de reserva para salvajes
  SPR.monBack = {
    FLAMOTOR: makeSprite(ART_FLAMOTOR_BACK, PAL_FLAMOTOR, 2),
    AQUABOT:  makeSprite(ART_AQUABOT_BACK, PAL_AQUABOT, 2),
    VEGETRON: makeSprite(ART_VEGETRON_BACK, PAL_VEGETRON, 2),
    TUERKIN:  mirrorSprite(SPR.mon.TUERKIN),
    VOLTIN:   mirrorSprite(SPR.mon.VOLTIN)
  };

  SPR.flowerB = makeSprite(ART_TILE_FLOWER_B, PAL_TILES);
  SPR.tiles = {
    ',': makeSprite(ART_TILE_GRASS, PAL_TILES),
    ';': makeSprite(ART_TILE_TALLGRASS, PAL_TILES),
    'T': makeSprite(ART_TILE_TREE, PAL_TILES),
    '.': makeSprite(ART_TILE_PATH, PAL_TILES),
    'f': makeSprite(ART_TILE_FLOWER_A, PAL_TILES),
    'A': makeSprite(ART_TILE_ROOF, PAL_TILES),
    'W': makeSprite(ART_TILE_WALL, PAL_TILES),
    'w': makeSprite(ART_TILE_WINDOW, PAL_TILES),
    'D': makeSprite(ART_TILE_DOOR, PAL_TILES),
    'h': makeSprite(ART_TILE_DOOR, PAL_TILES),
    's': makeSprite(ART_TILE_SIGN, PAL_TILES),
    '_': makeSprite(ART_TILE_LABFLOOR, PAL_TILES),
    'B': makeSprite(ART_TILE_SHELF, PAL_TILES),
    'M': makeSprite(ART_TILE_MACHINE, PAL_TILES),
    'E': makeSprite(ART_TILE_MAT, PAL_TILES),
    '1': makeSprite(ART_TILE_CAPSULE, PAL_TILES),
    '2': makeSprite(ART_TILE_CAPSULE, PAL_TILES),
    '3': makeSprite(ART_TILE_CAPSULE, PAL_TILES)
  };
}
