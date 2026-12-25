# Reel «México vs. José Madero: Alba, Psalmos y Especial navideño» · 9:16

36 s, 1080×1920, 24 fps, −14 LUFS. Estilo **16-bit Pixel RPG** (lienzo 360×640 ×3), el mismo que el primer tráiler (`../trailer-jmv`). Todo lo que se ve del juego es juego real, grabado con bots.

| Paso | Comando |
|---|---|
| Todo | `sh build.sh` (`LIB=<librería de estilos>`; `GAME=<carpeta del juego>` si no está en el repo de la web al lado) |
| Tests (tiempos y datos) | `npm test` |
| Regrabar tomas | `node tools/capture.mjs [alba-pueblo alba-feria nave coro correas esquina museo-nav carmesi-nav noche-nav]` |
| Fotogramas sueltos | `node $LIB/core/render/still.mjs . 1.5 9 20 29 --size 1080x1920` |

Salida: `reel-alba-psalmos-navidad.mp4` y `poster.jpg` (no se suben al repo). Documentos: `specs/` (spec, plan y tareas), `TREATMENT.md`, `FACTS.md` y `CREDITS`.
