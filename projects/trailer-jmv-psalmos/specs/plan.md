# plan.md — Reel Psalmos + Especial navideño

## Decisiones
- **D1 Mismo estilo y lienzo** que el tráiler anterior (360×640 ×3). La pantalla del juego (320×224) va pixel a pixel.
- **D2 Juego real:**
  - 4-1 y 4-2 con `makePsalmosBot`, que ya alterna ◀ ▶ si lo atrapan; 4-3 con `makeSombraBot`.
  - Las tomas navideñas, con `bot` en 1-1 y 2-2 y caminando en el Museo.
  - Fecha fija: `__JMV_FECHA` = 15 jun 2027 para *Psalmos* (sin decorado navideño, que además no aplica en ese mundo) y 20 dic 2026 para lo navideño.
- **D3 Pieles de ventana:**
  - *Psalmos*: azul catedral, con marco cian como el contorno de la sombra.
  - *Navidad*: verde pino con borde rojo.
  - El cierre usa la piel de CR del tráiler anterior.
- **D4 Paleta como relato:** el azul de *Psalmos* se enfría hacia blanco en la transición (16–18 s) mientras cae nieve sobre el marco. La nieve es por código, con la misma idea del juego: copos deterministas.
- **D5 Música:**
  - 120 bpm, compás de 2 s.
  - *Psalmos* en mi menor, con órgano de pulso y campanas, sin batería los 4 primeros segundos.
  - *Navidad*: cascabel de ruido y arpegio en sol mayor.
  - Cierre: fanfarria y silencio.
- **D6 Zona segura:** y = 74–513 nativos.

## Riesgos
| Riesgo | Mitigación |
|---|---|
| El bot no llega a la captura de Las correas dentro de la toma | Grabar 4-2 de sobra y elegir el tramo con `from`; si hace falta, colocar a Pepe cerca de Las correas por `__jmv` al empezar (sigue siendo juego real) |
| El jefe de 4-3 tarda en llegar a la fusión | Grabar 4-3 completo y elegir los tramos |
| ffmpeg 6 en esta máquina | `tools/master.sh` propio (igual que el tráiler anterior) |
