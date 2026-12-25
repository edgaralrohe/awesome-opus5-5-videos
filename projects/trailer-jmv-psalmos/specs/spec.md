# spec.md — Reel «México vs. José Madero: Alba, Psalmos y Especial navideño»

> Metodología SDD (Dominicode). Pedido de Edgar (25 dic 2026): «Necesito un trailer […] presentando los nuevos niveles y el modo navidad». Aclarado el mismo día: solo el de México vs. José Madero, reel vertical de unos 30 s. Se entrega para revisión; no se publica nada en la web.
> **v2 (25 dic 2026), pedido de Edgar: «Falta también incluir alba».** Entra el Mundo 3 *Alba* antes de *Psalmos*; el reel pasa a 36 s.

## 1. Visión
Un reel de Instagram de **36 s** que anuncia las novedades del juego:
- el **Mundo 3 «Alba»**, el paseo al amanecer;
- el **Mundo 4 «Psalmos»**, con sus 3 niveles;
- el **Especial navideño**.

Sigue la línea del primer tráiler (estilo 16-bit Pixel RPG y juego real grabado con bots) para que se reconozca como la misma serie.

## 2. Usuarios
- **Quien ya jugó** los mundos 1 y 2: tiene que ver en 4 s que hay dos mundos nuevos y un especial.
- **Quien no lo conoce:** tiene que saber que es gratis, dónde jugarlo y que es un homenaje de fans.
- **Edgar / CR:** lo revisa antes de subirlo a sus redes.

## 3. Funcionalidades
- F1 **Gancho de juego real** desde el fotograma 0: el pueblo de *Alba* al amanecer, con «¡NUEVOS! MUNDOS 3 Y 4».
- F1b ***Alba*** en juego real: un paseo sin vidas, con la Maldita Rueda.
- F2 **Los 3 niveles con su mecánica**, en una frase cada uno:
  - 4-1: la sombra pisa placas y abre rejas;
  - 4-2: Las correas te atrapan y alternas para soltarte (versión arreglada v13.1);
  - 4-3: la jefa La Sombra.
- F3 **Especial navideño** en juego real: nieve, gorro y guirnalda en el Museo, *Carmesí* y *Noche*, con sus fechas (1 dic–6 ene).
- F4 **Cierre:** logotipo, «4 mundos para jugar gratis», la web y la sección Games, la Arena con su fuente y el rótulo «HOMENAJE NO OFICIAL · @COLORESRUIDOSOS».
- F5 **Sonido:** chiptune original por código, sin música ni letras de José Madero, a −14 LUFS.

## 4. Flujos (guion; detalle en TREATMENT.md)
1. 0–4 s: gancho con los dos mundos nuevos.
2. 4–8 s: Mundo 3 *Alba*.
3. 8–20 s: Mundo 4 *Psalmos*, 4 s por nivel, con el jefe al final.
4. 20–30 s: transición nevada y modo navideño (Museo, *Carmesí* y *Noche*).
5. 30–36 s: tarjeta final.

## 5. Arquitectura
Es el mismo motor que el tráiler anterior (`projects/trailer-jmv`), copiado y adaptado:
- `tools/capture.mjs`: graba tomas del juego real con reloj controlado y los bots de `tests/bot.js` (`albaBot`, `makePsalmosBot`, `makeSombraBot` y `bot`). Fija la fecha con `__JMV_FECHA`: junio para *Alba* y *Psalmos* y 20 dic para las tomas navideñas.
- `src/timeline.js`: única fuente de tiempos, textos y eventos de sonido.
- `src/main.js` y `src/px.js`: composición determinista en un lienzo de 360×640 ×3.
- `tools/score.py` hace la música, `tools/master.sh` el máster, y `core/render/video.mjs` de la librería renderiza el video.

## 6. NFR
- **Formato:** 1080×1920, 24 fps, H.264 + AAC; −14 LUFS integrados y pico ≤ −1 dBTP.
- **Lectura:** cada texto se ve al menos `readTime` (sin contar espacios, caracteres ÷ 15 + 1,5 s) y queda dentro de la zona segura (y = 74–513 nativos).
- **Veracidad:** todo dato en pantalla está en FACTS.md con 2 fuentes o más. Ficción y funciones del juego se presentan como tales.
- **Ética:** Las correas sin figura humana. Prensa genérica. Sin logos ni música de terceros. Sin la cara real de Madero.
- **Reproducible:** `sh build.sh` regenera todo; los tests de tiempos y datos pasan.
