import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BPM, BEAT, DUR, SECS, CUTS, TEXTS_TL, SHOTS, readTime } from '../src/timeline.js';

const BAR = 4 * BEAT;

test('120 bpm y 36 s (18 compases)', () => {
  assert.equal(BPM, 120); assert.equal(BEAT, 0.5); assert.equal(DUR, 36);
});

test('las secciones van seguidas y empiezan en compás', () => {
  let t = 0;
  for (const s of SECS) { assert.equal(s.t, t, s.id); assert.equal((s.t / BAR) % 1, 0, s.id); t += s.bars * BAR; }
  assert.equal(t, DUR);
});

test('cada corte cae en el tiempo 1 o en el 3', () => {
  for (const c of CUTS) assert.ok(Math.abs(c.t / BEAT - Math.round(c.t / BEAT)) < 1e-9 && Math.round(c.t / BEAT) % 2 === 0, `${c.id} en ${c.t}`);
});

test('cada texto dura al menos su tiempo de lectura y queda dentro del reel', () => {
  for (const x of TEXTS_TL) {
    assert.ok(x.t1 - x.t0 >= readTime(x.text) - 1e-9, `«${x.text}»: ${(x.t1 - x.t0).toFixed(2)} s < ${readTime(x.text).toFixed(2)} s`);
    assert.ok(x.t0 >= 0 && x.t1 <= DUR);
  }
  const fin = SECS.find((s) => s.id === 'cierre');
  assert.ok(fin.bars * BAR >= 4, 'tarjeta final de 4 s o más');
});

test('las tomas de juego real cubren sin huecos hasta el cierre', () => {
  let t = 0;
  for (const s of SHOTS) { assert.equal(s.t0, t, `${s.clip}@${s.t0}`); assert.ok(s.t1 > s.t0); t = s.t1; }
  assert.equal(t, SECS.find((s) => s.id === 'cierre').t);
});

test('guion: abre con Alba, luego Psalmos, sus 3 niveles, Las correas (no «camisa»), y luego el Especial navideño', () => {
  const tx = TEXTS_TL.map((x) => x.text);
  assert.equal(SHOTS[0].clip, 'alba-pueblo', 'gancho de juego real en Alba en el fotograma 0');
  assert.ok(SHOTS.some((s) => s.clip === 'alba-feria'), 'Alba en la feria');
  assert.ok(SHOTS.findIndex((s) => s.clip.startsWith('alba')) < SHOTS.findIndex((s) => s.clip === 'nave'), 'Alba antes que Psalmos');
  for (const c of ['nave', 'correas', 'esquina', 'museo-nav', 'carmesi-nav', 'noche-nav']) assert.ok(SHOTS.some((s) => s.clip === c), c);
  const order = (c) => SHOTS.findIndex((s) => s.clip === c);
  assert.ok(order('esquina') < order('museo-nav'), 'Psalmos antes que la Navidad');
  for (const s of ['¡NUEVOS! MUNDOS 3 Y 4', 'MUNDO 3 · ALBA · 2018', 'MUNDO 4 · PSALMOS · 2019', 'CUIDADO CON LAS CORREAS', 'JEFA: LA SOMBRA', 'ESPECIAL NAVIDEÑO', 'DEL 1 DIC AL 6 ENE']) assert.ok(tx.includes(s), s);
  for (const s of tx) { assert.doesNotMatch(s, /CAMISA/); assert.doesNotMatch(s, /ALTERNÁ/); }
});
