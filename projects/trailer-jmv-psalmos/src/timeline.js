// Única fuente de tiempos del reel «Alba, Psalmos y Especial navideño» (TREATMENT §3). 120 bpm: tiempo = 0,5 s, compás = 2 s.
export const BPM = 120;
export const BEAT = 60 / BPM;
const BAR = 4 * BEAT;

export const SECS = [
  { id: 'alba', t: 0, bars: 4 },      // 0–8: gancho y Mundo 3 «Alba»
  { id: 'psalmos', t: 8, bars: 6 },   // 8–20: el Mundo 4 y sus 3 niveles
  { id: 'nieve', t: 20, bars: 1 },    // 20–22: cae la nieve sobre el reel
  { id: 'navidad', t: 22, bars: 4 },  // 22–30: el Especial navideño en juego real
  { id: 'cierre', t: 30, bars: 3 },   // 30–36: tarjeta final
];
export const DUR = SECS.at(-1).t + SECS.at(-1).bars * BAR;

// Tomas del juego real (out/clips/<id>, 24 fps): fotograma de arranque.
export const SHOTS = [
  { clip: 'alba-pueblo', t0: 0, t1: 2, from: 0 },     // el pueblo blanco al amanecer
  { clip: 'alba-pueblo', t0: 2, t1: 4, from: 100 },   // un pasaje del disco
  { clip: 'alba-feria', t0: 4, t1: 6, from: 250 },    // sube a la Maldita Rueda
  { clip: 'alba-feria', t0: 6, t1: 8, from: 296 },    // arriba de la rueda, sigue adelante
  { clip: 'nave', t0: 8, t1: 10, from: 322 },         // subiendo por la catedral, la sombra detrás
  { clip: 'nave', t0: 10, t1: 12, from: 90 },         // la sombra copia a Pepe
  { clip: 'correas', t0: 12, t1: 14, from: 8 },       // Las correas lo atrapan: panel de escape
  { clip: 'coro', t0: 14, t1: 16, from: 440 },        // 4-2: gancho al candelabro con la sombra detrás
  { clip: 'esquina', t0: 16, t1: 18, from: 282 },     // la jefa La Sombra, expuesta en la luz
  { clip: 'esquina', t0: 18, t1: 20, from: 560 },     // ¡JEFE VENCIDO!
  { clip: 'museo-nav', t0: 20, t1: 22, from: 0 },     // el Museo nevado (entra la nieve)
  { clip: 'museo-nav', t0: 22, t1: 26, from: 40 },    // Pepe con gorro por el pasillo
  { clip: 'carmesi-nav', t0: 26, t1: 28, from: 92 },  // Carmesí con nieve y guirnaldas
  { clip: 'noche-nav', t0: 28, t1: 30, from: 60 },    // Noche: guirnalda gris
];
export const CUTS = SHOTS.map((s) => ({ id: `${s.clip}@${s.t0}`, t: s.t0 })).concat([{ id: 'cierre', t: 30 }]);

export const TEXTS_TL = [
  { id: 'titulo', t0: 0, t1: 4, text: 'MÉXICO VS. JOSÉ MADERO' },
  { id: 'h0a', t0: 0, t1: 4, text: '¡NUEVOS! MUNDOS 3 Y 4' },
  { id: 'h0b', t0: 0, t1: 4, text: 'Y ESPECIAL NAVIDEÑO' },
  { id: 'a0', t0: 4, t1: 8, text: 'MUNDO 3 · ALBA · 2018' },
  { id: 'a0a', t0: 4, t1: 8, text: 'UN PASEO AL AMANECER' },
  { id: 'a0b', t0: 4, t1: 8, text: 'SIN VIDAS: SIGUE ADELANTE' },
  { id: 'fuenteA', t0: 4, t1: 8, text: 'FUENTES: ZETA · ALLMUSIC · MILENIO' },
  { id: 'n1', t0: 8, t1: 12, text: 'MUNDO 4 · PSALMOS · 2019' },
  { id: 'n1a', t0: 8, t1: 12, text: '4-1 · TU SOMBRA TE COPIA' },
  { id: 'n1b', t0: 8, t1: 12, text: 'PISA PLACAS Y ABRE REJAS' },
  { id: 'fuente0', t0: 8, t1: 12, text: 'FUENTES: ZETA · APPLE MUSIC' },
  { id: 'n2', t0: 12, t1: 16, text: '4-2 · EL CORO' },
  { id: 'n2a', t0: 12, t1: 16, text: 'CUIDADO CON LAS CORREAS' },
  { id: 'n2b', t0: 12, t1: 16, text: 'ALTERNA ◀ ▶ Y SUÉLTATE' },
  { id: 'n3', t0: 16, t1: 20, text: '4-3 · LA ESQUINA' },
  { id: 'n3a', t0: 16, t1: 20, text: 'JEFA: LA SOMBRA' },
  { id: 'n3b', t0: 16, t1: 20, text: 'LLÉVALA A LA LUZ' },
  { id: 'xmas', t0: 20, t1: 30, text: 'ESPECIAL NAVIDEÑO' },
  { id: 'ypor', t0: 20, t1: 22.5, text: 'Y POR NAVIDAD…' },
  { id: 'x1', t0: 22.5, t1: 26, text: 'NIEVE, GORRO Y GUIRNALDAS' },
  { id: 'x2a', t0: 26, t1: 30, text: 'EN CARMESÍ, NOCHE Y EL MUSEO' },
  { id: 'x2b', t0: 26, t1: 30, text: 'DEL 1 DIC AL 6 ENE' },
  { id: 'logo', t0: 30, t1: 36, text: 'MÉXICO VS. JOSÉ MADERO' },
  { id: 'cta', t0: 30.5, t1: 36, text: '4 MUNDOS PARA JUGAR GRATIS' },
  { id: 'dev', t0: 30.5, t1: 36, text: 'EN CELULAR Y COMPU' },
  { id: 'web', t0: 30.5, t1: 36, text: 'COLORESRUIDOSOS.GITHUB.IO' },
  { id: 'seccion', t0: 30.5, t1: 36, text: 'SECCIÓN GAMES' },
  { id: 'arena', t0: 30, t1: 36, text: 'RUMBO A LA ARENA CDMX' },
  { id: 'fecha', t0: 30, t1: 36, text: '21 Y 22 MAY 2027' },
  { id: 'fuente', t0: 30, t1: 36, text: 'FUENTES: LOS40 · GRUPO ANIMAL' },
  { id: 'homenaje', t0: 30, t1: 36, text: 'HOMENAJE NO OFICIAL · @COLORESRUIDOSOS' },
];

export const FACTS = [
  { id: 'F1', screen: 'PSALMOS · 2019' },
  { id: 'F2', screen: '21 Y 22 MAY 2027' },
  { id: 'F3', screen: 'ALBA · 2018' },
];

// Tiempo de lectura de la librería: no espacios ÷ 15 + 1,5 s.
export const readTime = (s) => s.replace(/\s/g, '').length / 15 + 1.5;

// Golpes con sacudida: la captura de Las correas y la derrota de la jefa (fotogramas reales).
export const HITS = [12 + (22 - 8) / 24, 18];
// Forcejeo: cada alternancia del jugador mientras está atrapado (tomas 8–12).
export const STRUGGLE = Array.from({ length: 6 }, (_, k) => 12 + (22 - 8) / 24 + 0.4 + k * 0.375).filter((t) => t < 14.5);

// Eventos de sonido (los lee tools/score.py vía out/timeline.json).
export const EV = [
  { t: 0, type: 'bell' }, { t: 4, type: 'select' }, { t: 4, type: 'mosaic' },
  { t: 8, type: 'select' }, { t: 8, type: 'mosaic' },
  { t: 12, type: 'select' }, { t: 12, type: 'mosaic' }, ...STRUGGLE.map((t) => ({ t, type: 'tick' })), { t: 14, type: 'fanfare' },
  { t: 16, type: 'select' }, { t: 16, type: 'mosaic' }, { t: 18, type: 'bell' }, { t: 18.5, type: 'fanfare' },
  { t: 20, type: 'sleigh' }, { t: 20, type: 'gliss' }, { t: 22, type: 'mosaic' }, { t: 26, type: 'mosaic' }, { t: 28, type: 'mosaic' },
  { t: 30, type: 'mosaic' }, { t: 30.5, type: 'start' },
];
