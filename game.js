// MAKINAMON - motor del juego, estilo Pokemon Oro/Plata (GBC)
'use strict';

const TILE = 16, SW = 160, SH = 144;
const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
ctx.imageSmoothingEnabled = false;

function irand(n) { return Math.floor(Math.random() * n); }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function pr(i, t) { return ((i * 97 + t * 53) % 29) / 29; } // pseudoaleatorio estable

// ============ FUENTE BITMAP 5x7 ============
const FONT = {
  'A':[14,17,17,31,17,17,17],'B':[30,17,17,30,17,17,30],'C':[14,17,16,16,16,17,14],
  'D':[30,17,17,17,17,17,30],'E':[31,16,16,30,16,16,31],'F':[31,16,16,30,16,16,16],
  'G':[14,17,16,23,17,17,14],'H':[17,17,17,31,17,17,17],'I':[14,4,4,4,4,4,14],
  'J':[7,2,2,2,2,18,12],'K':[17,18,20,24,20,18,17],'L':[16,16,16,16,16,16,31],
  'M':[17,27,21,21,17,17,17],'N':[17,25,21,19,17,17,17],'O':[14,17,17,17,17,17,14],
  'P':[30,17,17,30,16,16,16],'Q':[14,17,17,17,21,18,13],'R':[30,17,17,30,20,18,17],
  'S':[15,16,16,14,1,1,30],'T':[31,4,4,4,4,4,4],'U':[17,17,17,17,17,17,14],
  'V':[17,17,17,17,17,10,4],'W':[17,17,17,21,21,21,10],'X':[17,17,10,4,10,17,17],
  'Y':[17,17,10,4,4,4,4],'Z':[31,1,2,4,8,16,31],
  'Ñ':[14,0,17,25,21,19,17],'~':[0,0,17,17,17,10,4],
  '0':[14,17,19,21,25,17,14],'1':[4,12,4,4,4,4,14],'2':[14,17,1,2,4,8,31],
  '3':[31,2,4,2,1,17,14],'4':[2,6,10,18,31,2,2],'5':[31,16,30,1,1,17,14],
  '6':[6,8,16,30,17,17,14],'7':[31,1,2,4,8,8,8],'8':[14,17,17,14,17,17,14],
  '9':[14,17,17,15,1,2,12],
  '.':[0,0,0,0,0,12,12],',':[0,0,0,0,12,4,8],'!':[4,4,4,4,4,0,4],
  '?':[14,17,1,2,4,0,4],'¡':[4,0,4,4,4,4,4],'¿':[4,0,4,8,16,17,14],
  ':':[0,12,12,0,12,12,0],"'":[4,4,0,0,0,0,0],'-':[0,0,0,14,0,0,0],
  '/':[1,2,2,4,8,8,16],'(':[2,4,8,8,8,4,2],')':[8,4,2,2,2,4,8],
  '▼':[0,0,31,14,4,0,0],'►':[16,24,28,24,16,0,0],' ':[0,0,0,0,0,0,0]
};
function sanitize(s) {
  return s.replace(/ñ/g, 'Ñ')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/Ñ/g, 'Ñ');
}
function drawText(c, x, y, str, color) {
  c.fillStyle = color || '#202020';
  str = sanitize(String(str));
  let cx = x;
  for (const ch of str) {
    const up = (ch === '~') ? '~' : ch.toUpperCase();
    const g = FONT[up] || FONT['?'];
    for (let r = 0; r < 7; r++) {
      const bits = g[r];
      for (let b = 0; b < 5; b++) {
        if (bits & (16 >> b)) c.fillRect(cx + b, y + r, 1, 1);
      }
    }
    cx += 6;
  }
  return cx;
}

// ============ AUDIO ============
let AC = null, musicOn = true, musicTimer = null;
let curSong = null, songIdx = 0, nextNote = 0;
const NOTES = {
  R:0, E2:82.4, F2:87.3, G2:98, A2:110, B2:123.5,
  C3:130.8, D3:146.8, E3:164.8, F3:174.6, G3:196, A3:220, B3:246.9,
  C4:261.6, D4:293.7, E4:329.6, F4:349.2, Fs4:370, G4:392, A4:440, B4:493.9,
  C5:523.3, D5:587.3, Ds5:622.3, E5:659.3, F5:698.5, Fs5:740, G5:784, A5:880
};
// melodia + bajo (dos canales, originales)
const SONG_TOWN = { tempo: 0.17, tracks: [
  { wave: 'square', vol: 0.022, seq: [
    'E5','R','C5','R','A4','R','C5','D5','E5','G5','E5','D5','C5','R','A4','R',
    'B4','R','D5','R','G4','R','B4','C5','D5','E5','D5','B4','A4','R','R','R'] },
  { wave: 'triangle', vol: 0.06, seq: [
    'A3','R','E3','R','A3','R','E3','R','F3','R','C3','R','F3','R','C3','R',
    'G3','R','D3','R','G3','R','D3','R','E3','R','B2','R','E3','R','B2','R'] }
] };
const SONG_BATTLE = { tempo: 0.115, tracks: [
  { wave: 'square', vol: 0.022, seq: [
    'R','R','R','R','R','R','R','R','E5','Ds5','E5','B4','G4','B4','E4','R',
    'A4','C5','E5','A5','G5','E5','C5','E5','B4','D5','Fs5','B4','D5','B4','Fs4','R'] },
  { wave: 'triangle', vol: 0.065, seq: [
    'E2','E2','E3','E2','E2','E3','E2','E3','E2','E2','E3','E2','E2','E3','E2','E3',
    'C3','C3','C3','C3','D3','D3','D3','D3','B2','B2','B2','B2','B2','B2','B2','B2'] }
] };

function initAudio() {
  if (AC) return;
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  musicTimer = setInterval(scheduleMusic, 70);
}
function tone(freq, dur, type, vol, when) {
  if (!AC || !freq) return;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type || 'square'; o.frequency.value = freq;
  const t0 = when || AC.currentTime;
  g.gain.setValueAtTime(vol || 0.04, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g); g.connect(AC.destination);
  o.start(t0); o.stop(t0 + dur);
}
function sweep(f0, f1, dur, type, vol) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type || 'square';
  const t0 = AC.currentTime;
  o.frequency.setValueAtTime(f0, t0);
  o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t0 + dur);
  g.gain.setValueAtTime(vol || 0.05, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g); g.connect(AC.destination);
  o.start(t0); o.stop(t0 + dur);
}
function setSong(s) { curSong = s; songIdx = 0; nextNote = AC ? AC.currentTime + 0.05 : 0; }
function scheduleMusic() {
  if (!AC || !musicOn || !curSong) return;
  while (nextNote < AC.currentTime + 0.25) {
    for (const tr of curSong.tracks) {
      const n = tr.seq[songIdx % tr.seq.length];
      if (NOTES[n]) tone(NOTES[n], curSong.tempo * 0.92, tr.wave, tr.vol, nextNote);
    }
    songIdx++; nextNote += curSong.tempo;
  }
}
function sfxBeep() { tone(720, 0.06, 'square', 0.05); }
function sfxConfirm() { tone(880, 0.05, 'square', 0.05); if (AC) tone(1320, 0.07, 'square', 0.05, AC.currentTime + 0.05); }
function sfxHit() { sweep(220, 60, 0.18, 'sawtooth', 0.09); }
function sfxFaint() { sweep(500, 80, 0.45, 'square', 0.07); }
function sfxEncounter() {
  if (!AC) return;
  sweep(50, 38, 0.6, 'sawtooth', 0.1);
  const run = [740, 620, 520, 440, 370, 310];
  run.forEach((f, i) => tone(f, 0.07, 'square', 0.06, AC.currentTime + i * 0.055));
}
const CRIES = { FLAMOTOR: 200, AQUABOT: 340, VEGETRON: 280, TUERKIN: 620, VOLTIN: 820 };
function sfxCry(id) {
  if (!AC) return;
  const f = CRIES[id] || 400;
  sweep(f * 1.4, f, 0.12, 'square', 0.07);
  setTimeout(() => sweep(f, f * 0.55, 0.25, 'square', 0.06), 110);
}

// ============ ENTRADA ============
const keys = {};
let pressBuf = {};
window.addEventListener('keydown', e => {
  initAudio();
  if (AC && AC.state === 'suspended') AC.resume();
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key)) e.preventDefault();
  if (!keys[e.key]) pressBuf[e.key] = true;
  keys[e.key] = true;
  if (e.key === 'm' || e.key === 'M') musicOn = !musicOn;
});
window.addEventListener('keyup', e => { keys[e.key] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
// consume al leer: una pulsacion = una sola accion
function pressed(k) {
  const take = (...ks) => {
    let hit = false;
    for (const kk of ks) if (pressBuf[kk]) { hit = true; delete pressBuf[kk]; }
    return hit;
  };
  if (k === 'A') return take('z', 'Z', 'Enter', ' ');
  if (k === 'B') return take('x', 'X', 'Escape');
  return take(k);
}

// ============ DATOS ============
const SPECIES = {
  FLAMOTOR: { name: 'FLAMOTOR', type: 'FUEGO', hp: 22, atk: 7, move: 'ASCUAS',
    dex: 'El MAKINAMON CALDERA. Su horno arde sin descanso.' },
  AQUABOT: { name: 'AQUABOT', type: 'AGUA', hp: 24, atk: 6, move: 'ACUACHORRO',
    dex: 'El MAKINAMON GRIFO. Guarda 40 litros a presión.' },
  VEGETRON: { name: 'VEGETRON', type: 'PLANTA', hp: 23, atk: 6, move: 'HOJA TURBO',
    dex: 'El MAKINAMON MACETA. Su brote crece con su ánimo.' },
  TUERKIN: { name: 'TUERKIN', type: 'METAL', hp: 16, atk: 5, move: 'PERNAZO' },
  VOLTIN: { name: 'VOLTIN', type: 'CHISPA', hp: 15, atk: 6, move: 'CHISPAZO' }
};
const MOVEFX = {
  'PLACAJE': 'hit', 'PERNAZO': 'hit', 'ASCUAS': 'ember',
  'ACUACHORRO': 'water', 'HOJA TURBO': 'leaf', 'CHISPAZO': 'bolt'
};
function makeMon(id, level) {
  const s = SPECIES[id];
  const max = s.hp + level * 2;
  return { id, name: s.name, type: s.type, level, hpMax: max, hp: max,
    atk: s.atk, moves: ['PLACAJE', s.move] };
}

// ============ MAPAS ============
const MAP_TOWN = {
  name: 'PUEBLO ENGRANAJE',
  rows: [
    'TTTTTTTTTTTTTTTTTTTT',
    'T;;;;;;;T..T;;;;;;;T',
    'T;;;;;;;T..T;;;;;;;T',
    'T;;;;;;;;..;;;;;;;;T',
    'T;;;;;;;;..;;;;;;;;T',
    'TTTTTTT,,..,,TTTTTTT',
    'T,,,,,,,,..,,,,,,,,T',
    'T,AAAAA,,..,,AAAA,,T',
    'T,WwWwW,,..,,wWWw,,T',
    'T,WWDWW,,..,,WhWW,,T',
    'T,,s.,,,,..,,,.,,,,T',
    'T,,..............,,T',
    'T,,,,,,,,..,,,,,,,,T',
    'T,ff,,,,,..,,,,ff,,T',
    'T,,,,,,,,..,,,,,,,,T',
    'T,ff,,,,,..,,,,ff,,T',
    'T,,,,,,,,..,,,,,,,,T',
    'TTTTTTTTTTTTTTTTTTTT'
  ],
  outdoor: true
};
const MAP_LAB = {
  name: 'LAB. MAKINAMON',
  rows: [
    'BBBBMMBBBB',
    '__________',
    '_____123__',
    '__________',
    '__________',
    '__________',
    '__________',
    '__________',
    '____EE____'
  ],
  outdoor: false
};
const SOLID = 'TAWwshBM123';

function tileAt(map, x, y) {
  if (y < 0 || y >= map.rows.length || x < 0 || x >= map.rows[0].length) return 'T';
  return map.rows[y][x];
}

// ============ ESTADO GLOBAL ============
const G = {
  state: 'title',   // title | play | battle
  map: MAP_LAB,
  hasStarter: false,
  mon: null,
  preview: null,    // {id} ficha de eleccion de inicial
  frame: 0,
  fade: 0, fadeDir: 0, fadeCb: null
};
const player = { x: 4, y: 5, px: 4 * TILE, py: 5 * TILE, dir: 'up', moving: false, step: 0, anim: 0 };
const profNpc = { x: 2, y: 2 };

// ============ DIALOGOS ============
const dlg = { active: false, pages: [], page: 0, chars: 0, done: null };
function wrapLines(text, width) {
  width = width || 22;
  const words = sanitize(text).split(' ');
  const lines = []; let cur = '';
  for (const w of words) {
    if ((cur + (cur ? ' ' : '') + w).length > width) { lines.push(cur); cur = w; }
    else cur += (cur ? ' ' : '') + w;
  }
  if (cur) lines.push(cur);
  return lines;
}
function wrapText(text, width) {
  const lines = wrapLines(text, width);
  const pages = [];
  for (let i = 0; i < lines.length; i += 2) pages.push(lines.slice(i, i + 2));
  return pages;
}
function say(texts, cb) {
  if (typeof texts === 'string') texts = [texts];
  dlg.active = true; dlg.pages = []; dlg.page = 0; dlg.chars = 0; dlg.done = cb || null;
  for (const t of texts) dlg.pages.push(...wrapText(t));
}
function updateDialog() {
  if (!dlg.active) return;
  const page = dlg.pages[dlg.page];
  const total = page.join('').length + page.length;
  if (dlg.chars < total) {
    dlg.chars += (keys['z'] || keys['Enter']) ? 3 : 1;
    if (dlg.chars > total) dlg.chars = total;
  } else if (pressed('A') || pressed('B')) {
    sfxBeep();
    if (dlg.page < dlg.pages.length - 1) { dlg.page++; dlg.chars = 0; }
    else {
      dlg.active = false;
      const cb = dlg.done; dlg.done = null;
      if (cb) cb();
    }
  }
}
function drawBox(x, y, w, h) {
  ctx.fillStyle = '#f8f8f8'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#202020';
  ctx.fillRect(x + 1, y + 1, w - 2, 1); ctx.fillRect(x + 1, y + h - 2, w - 2, 1);
  ctx.fillRect(x + 1, y + 1, 1, h - 2); ctx.fillRect(x + w - 2, y + 1, 1, h - 2);
  ctx.fillRect(x + 3, y + 3, w - 6, 1); ctx.fillRect(x + 3, y + h - 4, w - 6, 1);
  ctx.fillRect(x + 3, y + 3, 1, h - 6); ctx.fillRect(x + w - 4, y + 3, 1, h - 6);
}
function drawDialog() {
  if (!dlg.active) return;
  drawBox(0, SH - 48, SW, 48);
  const page = dlg.pages[dlg.page];
  let shown = dlg.chars;
  for (let i = 0; i < page.length; i++) {
    const line = page[i].slice(0, Math.max(0, shown));
    shown -= page[i].length + 1;
    drawText(ctx, 8, SH - 38 + i * 16, line);
  }
  const total = page.join('').length + page.length;
  if (dlg.chars >= total && (G.frame >> 4) % 2 === 0) drawText(ctx, SW - 12, SH - 10, '▼');
}

// ============ MENU DE OPCIONES ============
const menu = { active: false, options: [], idx: 0, done: null, x: 0, y: 0, w: 0 };
function choose(options, cb, x, y) {
  menu.active = true; menu.options = options; menu.idx = 0; menu.done = cb;
  menu.w = Math.max.apply(null, options.map(o => o.length)) * 6 + 22;
  menu.x = (x !== undefined) ? x : SW - menu.w;
  menu.y = (y !== undefined) ? y : SH - 48 - options.length * 14 - 10;
}
function updateMenu() {
  if (!menu.active) return;
  if (pressed('ArrowUp')) { menu.idx = (menu.idx + menu.options.length - 1) % menu.options.length; sfxBeep(); }
  if (pressed('ArrowDown')) { menu.idx = (menu.idx + 1) % menu.options.length; sfxBeep(); }
  if (pressed('A')) {
    sfxConfirm(); menu.active = false;
    const cb = menu.done; menu.done = null;
    if (cb) cb(menu.idx);
  } else if (pressed('B')) {
    menu.active = false;
    const cb = menu.done; menu.done = null;
    if (cb) cb(-1);
  }
}
function drawMenu() {
  if (!menu.active) return;
  const h = menu.options.length * 14 + 10;
  drawBox(menu.x, menu.y, menu.w, h);
  for (let i = 0; i < menu.options.length; i++) {
    drawText(ctx, menu.x + 14, menu.y + 6 + i * 14, menu.options[i]);
    if (i === menu.idx) drawText(ctx, menu.x + 6, menu.y + 6 + i * 14, '►');
  }
}

// ============ FUNDIDO ============
function fadeOut(cb) { G.fadeDir = 1; G.fadeCb = cb; }
function updateFade() {
  if (G.fadeDir === 0) return;
  G.fade += G.fadeDir * 0.08;
  if (G.fade >= 1) { G.fade = 1; G.fadeDir = -1; const cb = G.fadeCb; G.fadeCb = null; if (cb) cb(); }
  if (G.fade <= 0 && G.fadeDir === -1) { G.fade = 0; G.fadeDir = 0; }
}
function drawFade() {
  if (G.fade > 0) { ctx.globalAlpha = G.fade; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, SW, SH); ctx.globalAlpha = 1; }
}

// ============ MUNDO ============
function uiBusy() { return dlg.active || menu.active || G.fadeDir !== 0 || G.preview; }

function warpTo(map, x, y, dir) {
  fadeOut(() => {
    G.map = map; player.x = x; player.y = y;
    player.px = x * TILE; player.py = y * TILE;
    player.dir = dir; player.moving = false;
    setSong(SONG_TOWN);
  });
}

function openStarterPreview(id) {
  sfxCry(id);
  G.preview = { id };
  choose(['SI', 'NO'], i => {
    G.preview = null;
    if (i === 0) {
      G.hasStarter = true;
      G.mon = makeMon(id, 5);
      sfxConfirm();
      say(['¡Has recibido a ' + id + '!',
        'PROF. BIELA: ¡Gran elección! Su MAKINÚCLEO queda registrado a tu nombre.',
        'Ve a la HIERBA ALTA del norte del pueblo y ponlo a prueba.']);
    }
  }, 102, 94);
}

function tryInteract() {
  let tx = player.x, ty = player.y;
  if (player.dir === 'up') ty--; if (player.dir === 'down') ty++;
  if (player.dir === 'left') tx--; if (player.dir === 'right') tx++;
  const t = tileAt(G.map, tx, ty);

  if (G.map === MAP_LAB && tx === profNpc.x && ty === profNpc.y) {
    if (!G.hasStarter) {
      say(['¡Hola! Soy el PROF. BIELA. Investigo a los MAKINAMON: ¡criaturas máquina llenas de vida!',
        'Cada MAKINÚCLEO de la mesa contiene un MAKINAMON. ¡Acércate y elige el tuyo!']);
    } else {
      say(['¿Cómo va ' + G.mon.name + '? Déjame engrasarlo un poco...', '¡Listo! ¡Está en plena forma!'],
        () => { G.mon.hp = G.mon.hpMax; });
    }
    return true;
  }
  if (t === '1' || t === '2' || t === '3') {
    const id = ['FLAMOTOR', 'AQUABOT', 'VEGETRON'][+t - 1];
    if (G.hasStarter) { say('Ya tienes a tu compañero MAKINAMON.'); return true; }
    openStarterPreview(id);
    return true;
  }
  if (t === 's') { say('PUEBLO ENGRANAJE - LAB. de MAKINAMON del PROF. BIELA'); return true; }
  if (t === 'h') { say('Está cerrado con llave...'); return true; }
  if (t === 'B') { say('Hay libros de mecánica MAKINAMON muy gastados.'); return true; }
  if (t === 'M') { say('La MAKI-MAQUINA emite pitidos misteriosos...'); return true; }
  return false;
}

function canWalk(x, y) {
  const t = tileAt(G.map, x, y);
  if (SOLID.includes(t)) return false;
  if (G.map === MAP_LAB && x === profNpc.x && y === profNpc.y) return false;
  return true;
}

function onStepEnd() {
  const t = tileAt(G.map, player.x, player.y);
  if (G.map === MAP_TOWN && t === 'D') { warpTo(MAP_LAB, 4, 7, 'up'); return; }
  if (G.map === MAP_LAB && t === 'E') { warpTo(MAP_TOWN, 4, 10, 'down'); return; }
  if (t === ';' && G.hasStarter && Math.random() < 0.18) startBattle();
}

function updatePlay() {
  updateFade();
  updateDialog();
  updateMenu();
  if (uiBusy()) return;

  if (player.moving) {
    const sp = 2;
    if (player.dir === 'up') player.py -= sp;
    if (player.dir === 'down') player.py += sp;
    if (player.dir === 'left') player.px -= sp;
    if (player.dir === 'right') player.px += sp;
    player.anim++;
    if (player.px === player.x * TILE && player.py === player.y * TILE) {
      player.moving = false;
      onStepEnd();
    }
    return;
  }

  if (pressed('A')) { if (tryInteract()) return; }

  let dir = null;
  if (keys['ArrowUp']) dir = 'up';
  else if (keys['ArrowDown']) dir = 'down';
  else if (keys['ArrowLeft']) dir = 'left';
  else if (keys['ArrowRight']) dir = 'right';
  if (!dir) return;

  if (player.dir !== dir) { player.dir = dir; return; }
  let nx = player.x, ny = player.y;
  if (dir === 'up') ny--; if (dir === 'down') ny++;
  if (dir === 'left') nx--; if (dir === 'right') nx++;

  // sin makinamon no se puede salir del laboratorio
  if (G.map === MAP_LAB && tileAt(G.map, nx, ny) === 'E' && !G.hasStarter) {
    say('PROF. BIELA: ¡Espera! ¡No salgas sin tu MAKINAMON!');
    return;
  }
  if (canWalk(nx, ny)) {
    player.x = nx; player.y = ny; player.moving = true; player.anim = 0; player.step++;
  }
}

function drawPreview() {
  const p = G.preview;
  if (!p) return;
  drawBox(4, 4, 152, 136);
  const s = SPR.mon[p.id];
  ctx.drawImage(s, Math.round(80 - s.width / 2), 52 - s.height + 4);
  drawText(ctx, 12, 60, SPECIES[p.id].name);
  drawText(ctx, 12, 71, 'TIPO: ' + SPECIES[p.id].type);
  const lines = wrapLines(SPECIES[p.id].dex, 14);
  lines.slice(0, 4).forEach((ln, i) => drawText(ctx, 12, 86 + i * 10, ln));
  drawText(ctx, 12, 126, '¿TE LO QUEDAS?');
}

function drawPlay() {
  const mapW = G.map.rows[0].length * TILE, mapH = G.map.rows.length * TILE;
  const camx = clamp(player.px - (SW - TILE) / 2, 0, Math.max(0, mapW - SW));
  const camy = clamp(player.py - (SH - TILE) / 2, 0, Math.max(0, mapH - SH));
  ctx.fillStyle = G.map.outdoor ? '#80c068' : '#303038';
  ctx.fillRect(0, 0, SW, SH);

  const x0 = Math.floor(camx / TILE), y0 = Math.floor(camy / TILE);
  for (let ty = y0; ty <= y0 + 9; ty++) {
    for (let tx = x0; tx <= x0 + 10; tx++) {
      if (ty < 0 || ty >= G.map.rows.length || tx < 0 || tx >= G.map.rows[0].length) continue;
      const ch = G.map.rows[ty][tx];
      let spr = SPR.tiles[ch];
      if (ch === 'f' && ((G.frame >> 5) & 1)) spr = SPR.flowerB;
      if (spr) ctx.drawImage(spr, tx * TILE - camx, ty * TILE - camy);
    }
  }
  if (G.map === MAP_LAB) {
    ctx.drawImage(SPR.prof, profNpc.x * TILE - camx, profNpc.y * TILE - camy - 2);
  }
  const frames = SPR.player[player.dir];
  const f = player.moving ? frames[1 + ((player.step % 2) * 2) % frames.length] : frames[0];
  ctx.drawImage(f || frames[0], player.px - camx, player.py - camy - 2);

  drawPreview();
  drawDialog();
  drawMenu();
  drawFade();
}

// ============ COMBATE ============
const B = {
  on: false, enemy: null, mine: null, phase: 'idle', prompt: null, caption: null,
  dispE: 0, dispM: 0, anim: 0, flashE: 0, flashM: 0, hpCb: null,
  introX: 0, fx: null, lunge: 0, lungeMine: true, shake: 0, snap: null
};

function startBattle() {
  const id = Math.random() < 0.6 ? 'TUERKIN' : 'VOLTIN';
  B.enemy = makeMon(id, 3 + irand(3));
  B.mine = G.mon;
  B.dispE = B.enemy.hp; B.dispM = B.mine.hp;
  B.on = true; B.phase = 'trans'; B.anim = 0; B.flashE = 0; B.flashM = 0;
  B.introX = 0; B.prompt = null; B.caption = null; B.fx = null;
  B.lunge = 0; B.shake = 0;
  // instantanea del overworld para la transicion
  B.snap = document.createElement('canvas');
  B.snap.width = SW; B.snap.height = SH;
  B.snap.getContext('2d').drawImage(cv, 0, 0);
  G.state = 'battle';
  setSong(null);
  sfxEncounter();
}

function endBattle() {
  B.on = false; B.caption = null; B.prompt = null;
  G.state = 'play';
  setSong(SONG_TOWN);
}

function hpAnim(cb) { B.hpCb = cb; }

function dmgCalc(att) {
  return Math.max(2, Math.floor(att.atk * att.level / 7) + irand(3));
}

function playFx(kind, onEnemy, done) {
  B.fx = { kind, onEnemy, t: 0, done };
  B.lunge = 16; B.lungeMine = onEnemy;
}

function battleMenu() {
  B.phase = 'menu';
  B.prompt = ['¿Qué hará', B.mine.name + '?'];
  choose(['LUCHAR', 'HUIR'], i => {
    if (i === 0) {
      B.prompt = null;
      choose(B.mine.moves, j => {
        if (j === -1) { battleMenu(); return; }
        playerAttack(j);
      }, 2, SH - 40);
    } else if (i === 1) {
      B.prompt = null;
      say('¡Has escapado sin problemas!', endBattle);
    } else battleMenu();
  }, undefined, SH - 40);
}

function playerAttack(j) {
  B.prompt = null;
  const mv = B.mine.moves[j];
  B.caption = B.mine.name + ' usó ' + mv + '!';
  playFx(MOVEFX[mv] || 'hit', true, () => {
    const d = dmgCalc(B.mine) + (j === 1 ? 2 : 0);
    B.enemy.hp = Math.max(0, B.enemy.hp - d);
    hpAnim(() => {
      B.caption = null;
      if (B.enemy.hp <= 0) {
        sfxFaint();
        say(['¡El ' + B.enemy.name + ' salvaje se debilitó!',
          B.mine.name + ' ganó ' + (B.enemy.level * 8) + ' PTS de EXP.'], endBattle);
      } else enemyAttack();
    });
  });
}

function enemyAttack() {
  const j = irand(2);
  const mv = B.enemy.moves[j];
  B.caption = 'El ' + B.enemy.name + ' salvaje usó ' + mv + '!';
  playFx(MOVEFX[mv] || 'hit', false, () => {
    const d = dmgCalc(B.enemy) + (j === 1 ? 2 : 0);
    B.mine.hp = Math.max(0, B.mine.hp - d);
    hpAnim(() => {
      B.caption = null;
      if (B.mine.hp <= 0) {
        sfxFaint();
        say([B.mine.name + ' se debilitó...', 'Vuelves corriendo al laboratorio del PROF. BIELA.'], () => {
          G.mon.hp = G.mon.hpMax;
          endBattle();
          warpTo(MAP_LAB, 4, 5, 'up');
        });
      } else battleMenu();
    });
  });
}

function updateBattle() {
  updateFade();
  if (B.phase === 'trans') {
    B.anim++;
    if (B.anim > 76) {
      B.phase = 'intro';
      setSong(SONG_BATTLE);
      sfxCry(B.enemy.id);
      say(['¡Un ' + B.enemy.name + ' salvaje apareció!', '¡Adelante, ' + B.mine.name + '!'], battleMenu);
    }
    return;
  }
  if (B.introX < 1) B.introX = Math.min(1, B.introX + 0.05);
  if (B.flashE > 0) B.flashE--;
  if (B.flashM > 0) B.flashM--;
  if (B.lunge > 0) B.lunge--;
  if (B.shake > 0) B.shake--;

  // efectos de ataque
  if (B.fx) {
    B.fx.t++;
    if (B.fx.t === 20) {
      sfxHit();
      if (B.fx.onEnemy) B.flashE = 16; else B.flashM = 16;
      B.shake = 8;
    }
    if (B.fx.t > 40) { const f = B.fx; B.fx = null; f.done(); }
    return;
  }

  // animacion de barras de vida
  let busyHp = false;
  if (B.dispE !== B.enemy.hp) { B.dispE += B.dispE > B.enemy.hp ? -0.5 : 0.5; if (Math.abs(B.dispE - B.enemy.hp) < 0.5) B.dispE = B.enemy.hp; busyHp = true; }
  if (B.dispM !== B.mine.hp) { B.dispM += B.dispM > B.mine.hp ? -0.5 : 0.5; if (Math.abs(B.dispM - B.mine.hp) < 0.5) B.dispM = B.mine.hp; busyHp = true; }
  if (!busyHp && B.hpCb) { const cb = B.hpCb; B.hpCb = null; cb(); }
  if (B.flashE === 0 && B.flashM === 0 && !B.hpCb) {
    updateDialog();
    updateMenu();
  }
}

function drawHpBar(x, y, w, cur, max) {
  ctx.fillStyle = '#404040'; ctx.fillRect(x - 1, y - 1, w + 2, 5);
  ctx.fillStyle = '#f8f8f8'; ctx.fillRect(x, y, w, 3);
  const pct = clamp(cur / max, 0, 1);
  ctx.fillStyle = pct > 0.5 ? '#30b830' : (pct > 0.2 ? '#e8a020' : '#e03028');
  ctx.fillRect(x, y, Math.round(w * pct), 3);
}

// centro del objetivo de un efecto
function fxTarget(onEnemy) {
  return onEnemy ? { x: 126, y: 32 } : { x: 38, y: 72 };
}
function fxSource(onEnemy) {
  return onEnemy ? { x: 38, y: 72 } : { x: 126, y: 32 };
}

function drawFx() {
  if (!B.fx) return;
  const t = B.fx.t, tg = fxTarget(B.fx.onEnemy), sc = fxSource(B.fx.onEnemy);
  const kind = B.fx.kind;
  if (kind === 'hit' && t >= 12 && t <= 30) {
    const d = (t - 12) * 1.6;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      ctx.fillStyle = i % 2 ? '#f8f8f8' : '#f8d020';
      ctx.fillRect(Math.round(tg.x + Math.cos(a) * d) - 1, Math.round(tg.y + Math.sin(a) * d) - 1, 3, 3);
    }
  }
  if (kind === 'ember' && t >= 4) {
    for (let i = 0; i < 7; i++) {
      const x = tg.x - 14 + pr(i, 0) * 28;
      const y = tg.y + 14 - ((t * 1.4 + i * 6) % 30);
      ctx.fillStyle = ['#f87818', '#d83020', '#f8d850'][(i + (t >> 2)) % 3];
      ctx.fillRect(Math.round(x), Math.round(y), 3, 3);
    }
  }
  if (kind === 'water') {
    for (let i = 0; i < 5; i++) {
      const s = clamp((t - 4 - i * 4) / 16, 0, 1);
      if (s <= 0 || s >= 1) continue;
      const x = sc.x + (tg.x - sc.x) * s;
      const y = sc.y + (tg.y - sc.y) * s - Math.sin(s * Math.PI) * 20;
      ctx.fillStyle = i % 2 ? '#3870d8' : '#78c8f0';
      ctx.fillRect(Math.round(x), Math.round(y), 2, 4);
    }
    if (t >= 20 && t <= 28) {
      ctx.fillStyle = '#78c8f0';
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(tg.x - 10 + i * 5, tg.y + 6 - ((t - 20) >> 1), 2, 2);
      }
    }
  }
  if (kind === 'leaf') {
    for (let i = 0; i < 4; i++) {
      const s = clamp((t - i * 5) / 22, 0, 1);
      if (s <= 0 || s >= 1) continue;
      const x = sc.x + (tg.x - sc.x) * s;
      const y = sc.y + (tg.y - sc.y) * s + Math.sin(s * 7 + i) * 7;
      ctx.fillStyle = i % 2 ? '#48a040' : '#88cc58';
      ctx.fillRect(Math.round(x), Math.round(y), 4, 2);
    }
  }
  if (kind === 'bolt' && t >= 8 && t <= 28 && ((t >> 1) & 1)) {
    ctx.fillStyle = (t >> 2) % 2 ? '#f8d850' : '#f8f8f8';
    let x = tg.x, y = 0;
    while (y < tg.y - 4) {
      const nx = tg.x + (pr(y, t >> 2) - 0.5) * 14;
      ctx.fillRect(Math.round(Math.min(x, nx)), y, Math.round(Math.abs(nx - x)) + 2, 2);
      x = nx; y += 6;
    }
    ctx.fillRect(tg.x - 4, tg.y - 4, 8, 8);
  }
}

function drawBattle() {
  if (B.phase === 'trans') {
    // flashes sobre el mundo y cierre en caja
    ctx.drawImage(B.snap, 0, 0);
    if (B.anim < 32) {
      if ((B.anim >> 2) % 2 === 1) {
        ctx.globalCompositeOperation = 'difference';
        ctx.fillStyle = '#f8f8f8'; ctx.fillRect(0, 0, SW, SH);
        ctx.globalCompositeOperation = 'source-over';
      }
    } else {
      const p = Math.min(1, (B.anim - 32) / 36);
      const tx = Math.round(p * SW / 2), ty = Math.round(p * SH / 2);
      ctx.fillStyle = '#101018';
      ctx.fillRect(0, 0, SW, ty); ctx.fillRect(0, SH - ty, SW, ty);
      ctx.fillRect(0, 0, tx, SH); ctx.fillRect(SW - tx, 0, tx, SH);
    }
    return;
  }
  const shx = B.shake > 0 ? ((G.frame & 1) ? 2 : -2) : 0;
  ctx.save();
  ctx.translate(shx, 0);
  ctx.fillStyle = '#f8f8e8'; ctx.fillRect(-4, 0, SW + 8, SH);
  // plataformas
  ctx.fillStyle = '#d8d0a8';
  ctx.fillRect(100, 50, 56, 6); ctx.fillRect(104, 48, 48, 10);
  ctx.fillRect(6, 92, 64, 6); ctx.fillRect(10, 90, 56, 10);

  // sprites (alineados a su plataforma, con embestida)
  const eSpr = SPR.mon[B.enemy.id], mSpr = SPR.monBack[B.mine.id];
  let lungeOff = 0;
  if (B.lunge > 0) lungeOff = B.lunge > 8 ? 16 - B.lunge : B.lunge;
  const ex = Math.round(106 + (1 - B.introX) * 60) - (B.lungeMine ? 0 : lungeOff);
  const mx = Math.round(12 - (1 - B.introX) * 70) + (B.lungeMine ? lungeOff : 0);
  if (!(B.flashE > 0 && (B.flashE >> 2) % 2 === 0)) ctx.drawImage(eSpr, ex, 54 - eSpr.height);
  if (!(B.flashM > 0 && (B.flashM >> 2) % 2 === 0)) ctx.drawImage(mSpr, mx, 96 - mSpr.height);

  drawFx();

  // caja enemigo (arriba izquierda)
  drawBox(2, 2, 88, 30);
  drawText(ctx, 8, 7, B.enemy.name);
  drawText(ctx, 8, 16, 'N~' + B.enemy.level);
  drawHpBar(34, 25, 48, B.dispE, B.enemy.hpMax);

  // caja jugador (derecha medio)
  drawBox(68, 52, 90, 42);
  drawText(ctx, 74, 57, B.mine.name);
  drawText(ctx, 74, 66, 'N~' + B.mine.level);
  drawHpBar(100, 75, 48, B.dispM, B.mine.hpMax);
  drawText(ctx, 100, 81, Math.round(B.dispM) + '/' + B.mine.hpMax);
  ctx.restore();

  if (B.caption && !dlg.active) {
    drawBox(0, SH - 48, SW, 48);
    const lines = wrapLines(B.caption, 24);
    lines.slice(0, 2).forEach((ln, i) => drawText(ctx, 8, SH - 38 + i * 16, ln));
  }
  if (B.prompt && !dlg.active && !B.caption) {
    drawBox(0, SH - 48, SW, 48);
    drawText(ctx, 8, SH - 38, B.prompt[0]);
    drawText(ctx, 8, SH - 22, B.prompt[1]);
  }
  drawDialog();
  drawMenu();
  drawFade();
}

// ============ TITULO ============
let titleAnim = 0;
function updateTitle() {
  titleAnim++;
  if (pressed('A')) {
    sfxConfirm();
    G.state = 'play';
    setSong(SONG_TOWN);
    say(['¡Bienvenido al mundo MAKINAMON!',
      'Muévete con las FLECHAS. Habla y confirma con Z o ENTER. Cancela con X.',
      'Habla con el PROF. BIELA y elige tu MAKINAMON.']);
  }
}
function drawTitle() {
  ctx.fillStyle = '#183048'; ctx.fillRect(0, 0, SW, SH);
  ctx.fillStyle = '#284878';
  for (let i = 0; i < 10; i++) ctx.fillRect(0, i * 16 + ((titleAnim / 4) % 16), SW, 2);

  const t = 'MAKINAMON';
  const tw = t.length * 12;
  const off = document.createElement('canvas');
  off.width = t.length * 6; off.height = 8;
  const oc = off.getContext('2d');
  drawText(oc, 0, 0, t, '#f8d020');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(off, 0, 0, off.width, 8, (SW - tw) / 2, 20, tw, 16);
  drawText(ctx, (SW - 14 * 6) / 2, 42, 'VERSIÓN MÁQUINA', '#f8f8f8');

  const s = SPR.mon.FLAMOTOR;
  ctx.drawImage(s, Math.round((SW - s.width) / 2), 96 - s.height);
  if ((titleAnim >> 5) % 2 === 0) drawText(ctx, (SW - 12 * 6) / 2, 116, '¡PULSA ENTER!', '#f8f8f8');
  drawText(ctx, (SW - 19 * 6) / 2, 132, 'PROF. BIELA - 2026', '#8098b0');
}

// ============ BUCLE PRINCIPAL ============
function tick() {
  G.frame++;
  if (G.state === 'title') updateTitle();
  else if (G.state === 'play') updatePlay();
  else if (G.state === 'battle') updateBattle();

  if (G.state === 'title') drawTitle();
  else if (G.state === 'play') drawPlay();
  else if (G.state === 'battle') drawBattle();

  pressBuf = {};
  requestAnimationFrame(tick);
}

buildSprites();

// parametros de depuracion: ?starter=0|1|2  ?battle  ?preview=0|1|2
(function () {
  const q = new URLSearchParams(location.search);
  if (q.has('starter')) {
    G.hasStarter = true;
    G.mon = makeMon(['FLAMOTOR', 'AQUABOT', 'VEGETRON'][+q.get('starter') || 0], 5);
    G.state = 'play';
    G.map = MAP_TOWN; player.x = 4; player.y = 10;
    player.px = player.x * TILE; player.py = player.y * TILE; player.dir = 'down';
  }
  if (q.has('battle')) {
    if (!G.mon) G.mon = makeMon('FLAMOTOR', 5);
    G.hasStarter = true;
    startBattle();
    B.anim = 77;
  }
  if (q.has('preview')) {
    G.state = 'play';
    openStarterPreview(['FLAMOTOR', 'AQUABOT', 'VEGETRON'][+q.get('preview') || 0]);
  }
})();

tick();
