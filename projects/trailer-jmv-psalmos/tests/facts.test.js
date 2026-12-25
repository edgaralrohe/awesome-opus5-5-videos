import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TEXTS_TL, FACTS } from '../src/timeline.js';

const facts = readFileSync(new URL('../FACTS.md', import.meta.url), 'utf8');
const all = TEXTS_TL.map((x) => x.text).join(' \n ');

test('cada dato en pantalla está en FACTS.md con 2 fuentes o más', () => {
  assert.ok(FACTS.length >= 3);
  assert.ok(FACTS.some((f) => f.screen === 'ALBA · 2018'), 'el dato de Alba');
  for (const f of FACTS) {
    assert.ok(all.includes(f.screen), `no sale en pantalla: ${f.screen}`);
    const row = facts.split('\n').find((l) => l.includes(`| ${f.id} |`));
    assert.ok(row, `falta ${f.id} en FACTS.md`);
    assert.ok((row.match(/https?:\/\//g) || []).length >= 2, `${f.id}: menos de 2 fuentes`);
  }
});

test('rótulo de homenaje, dónde se juega y fuente de la Arena en pantalla', () => {
  assert.match(all, /HOMENAJE NO OFICIAL · @COLORESRUIDOSOS/);
  assert.match(all, /COLORESRUIDOSOS\.GITHUB\.IO/);
  assert.match(all, /SECCIÓN GAMES/);
  assert.match(all, /FUENTES: LOS40 · GRUPO ANIMAL/);
});

test('sin datos de Psalmos sin verificar (ventas, filtraciones, sencillos, día exacto)', () => {
  assert.doesNotMatch(all, /N\.?º ?1|VENTAS|FILTRA|SENCILLO|SEP 2019|PETER PAN/);
});
