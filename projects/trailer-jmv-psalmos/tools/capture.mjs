// Graba tomas REALES del juego (spec §5, plan D2): Chromium con reloj controlado, paso de 60 Hz,
// bots de tests/bot.js y un PNG cada 2,5 pasos (24 fps). Fecha fija con __JMV_FECHA.
// Uso: node tools/capture.mjs [id…]   (GAME=<carpeta del juego>, por defecto el repo de la web al lado)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const GAME = process.env.GAME || resolve(HERE, '../../../coloresruidosos.github.io/juegos/mexico-vs-jose-madero');
const { chromium } = createRequire(import.meta.url)('playwright');
const JUNIO = '2027-06-15T12:00:00', DIC = '2026-12-20T12:00:00';
export const CLIPS = [
  { id: 'alba-pueblo', world: 'alba', level: 0, secs: 16, bot: 'alba', date: JUNIO },
  { id: 'alba-feria', world: 'alba', level: 1, secs: 30, bot: 'alba', date: JUNIO },
  { id: 'nave', world: 'psalmos', level: 0, secs: 24, bot: '4-1', date: JUNIO },
  { id: 'coro', world: 'psalmos', level: 1, secs: 24, bot: '4-2', date: JUNIO },
  // Las correas atrapan a Pepe: se le deja quieto a su altura y, atrapado, alterna a ritmo humano (cada 9 pasos).
  { id: 'correas', world: 'psalmos', level: 1, secs: 8, bot: 'correas', date: JUNIO, setup: 'correas' },
  { id: 'esquina', world: 'psalmos', level: 2, secs: 75, bot: 'sombra', date: JUNIO, after: true },
  { id: 'museo-nav', mode: 'museum', secs: 8, date: DIC },
  { id: 'carmesi-nav', world: 'carmesi', level: 0, secs: 10, bot: 'basic', date: DIC },
  { id: 'noche-nav', world: 'noche', level: 0, secs: 10, bot: 'basic', date: DIC },
];
const want = process.argv.slice(2);
const PORT = 5198;
const srv = spawn(process.execPath, ['scripts/serve.mjs'], { cwd: GAME, env: { ...process.env, PORT: String(PORT) }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((ok) => srv.stdout.once('data', ok));

const browser = await chromium.launch();
try {
  for (const clip of CLIPS.filter((c) => !want.length || want.includes(c.id))) {
    const ctx = await browser.newContext({ viewport: { width: 400, height: 300 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => console.error('page:', e.message));
    await page.clock.install({ time: 0 });
    await page.addInitScript((date) => {
      window.__JMV_FECHA = date;
      localStorage.setItem('jmv-save', JSON.stringify({ v: 1, options: { flashes: true, shake: true, assist: false, music: false, notas: false, navidad: true },
        worlds: { carmesi: { cleared: ['1-1', '1-2', '1-3'], best: {} }, noche: { cleared: ['2-1', '2-2', '2-3'], best: {} }, alba: { cleared: ['3-1', '3-2', '3-3'], best: {} } },
        unlocked: ['clasico', 'vampiro'], costume: 'auto', record: 0, seenPrologue: true,
        seenItems: ['A', 'J', 'Z', 'L', '+', 'amp', 'pua', 'antifaz', 'aceite', 'carta', 'gancho', 'hook', 'pieza', 'piezas', 'checkpoint', 'solo', 'placa', 'reja', 'sombra', 'campana'] }));
    }, clip.date);
    await page.goto(`http://localhost:${PORT}/`);
    await page.clock.runFor(500);
    await page.evaluate(async ({ world, level, mode, bot }) => {
      const b = await import('/tests/bot.js');
      window.__botFn = bot === '4-1' || bot === '4-2' ? b.makePsalmosBot(bot) : bot === 'sombra' ? b.makeSombraBot() : bot === 'alba' ? b.albaBot : b.bot;
      if (bot === 'correas') {
        let lado = 'left';
        window.__botFn = (g) => {
          const btn = {};
          if (g.captura && g.frame % 9 === 0) { btn[lado] = true; lado = lado === 'left' ? 'right' : 'left'; }
          else if (!g.captura && g.invuln > 0) btn.left = true;   // ya libre: se aleja
          return btn;
        };
      }
      if (mode === 'museum') window.__jmv.museum('carmesi');
      else window.__jmv.goto(level, world);
    }, clip);
    await page.clock.runFor(100);
    if (clip.setup === 'correas') {
      await page.clock.runFor(1500);
      await page.evaluate(() => { const g = window.__jmv.game, e = g.enemies.filter((e) => e.kind === 'camisa').sort((a, b) => b.y - a.y)[0]; g.player.x = e.x - 80; g.player.y = e.y + e.h - g.player.h; g.player.vx = 0; g.player.vy = 0; g.invuln = 0; g.player.facing = 1; });
    }
    const dir = join(HERE, 'out/clips', clip.id);
    await rm(dir, { recursive: true, force: true });
    await mkdir(dir, { recursive: true });
    const meta = [];
    let n = 0, steps = 0;
    while (n < clip.secs * 24 && steps < clip.secs * 60 * 3) {
      const st = await page.evaluate(({ mode }) => {
        const j = window.__jmv, g = j.game, h = j.held;
        const play = j.screen === 'play' && !j.paused && g && g.status === 'play';
        let btn = {};
        if (mode === 'museum') btn = { right: true };
        else if (play) btn = window.__botFn(g);
        else if (j.screen === 'cutscene' || j.screen === 'card') btn = { jump: (j.game?.frame ?? 0) % 40 < 2 };
        for (const k of ['left', 'right', 'jump', 'mic', 'special']) h[k] = !!btn[k];
        return { screen: j.screen, status: g && g.status, x: g && Math.round(g.player.x), y: g && Math.round(g.player.y), cap: !!(g && g.captura), boss: g && g.boss ? (g.boss.state ?? g.boss.hp) : null, hearts: g && g.hearts };
      }, clip);
      await page.clock.runFor(1000 / 60);
      steps++;
      const rec = mode(clip);
      if (!rec.includes(st.screen)) { if (meta.length && !clip.after) break; continue; }
      if (Math.floor(steps * 24 / 60) > Math.floor((steps - 1) * 24 / 60)) {
        const png = await page.evaluate(() => document.getElementById('game').toDataURL('image/png'));
        await writeFile(join(dir, `f${String(n).padStart(4, '0')}.png`), Buffer.from(png.split(',')[1], 'base64'));
        meta.push({ n, ...st });
        n++;
      }
    }
    await writeFile(join(dir, 'meta.json'), JSON.stringify(meta));
    const caps = meta.filter((m) => m.cap).map((m) => m.n);
    console.log(`${clip.id}: ${n} fotogramas · ${steps} pasos · último ${meta.at(-1)?.screen}/${meta.at(-1)?.status} · corazones ${meta.at(-1)?.hearts}` + (caps.length ? ` · capturado en ${caps[0]}–${caps.at(-1)}` : ''));
    await ctx.close();
  }
} finally {
  await browser.close();
  srv.kill();
}
function mode(c) { return c.mode === 'museum' ? ['museum'] : c.after ? ['play', 'victory', 'card', 'cutscene'] : ['play', 'victory']; }
