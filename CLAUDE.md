# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Resumen del proyecto

"SANTO VERSUS" es un juego de navegador en canvas (proyecto del bootcamp de Ironhack), hecho con HTML/CSS y JavaScript vanilla, más jQuery 3.3.1 cargado desde un CDN. Los textos de la interfaz y los identificadores están en español. No hay paso de build, gestor de paquetes ni linter. Las pruebas usan el ejecutor integrado de Node.js: `node --test tests/*.test.js`.

## Cómo correrlo

Abre `index.html` en el navegador, o sirve la raíz del repo con cualquier servidor estático (por ejemplo `python3 -m http.server`) y entra a `/index.html`. Todas las rutas de los assets son relativas, así que la estructura de carpetas tiene que quedarse como está.

## Arquitectura

- `index.html` + `main.js` + `style.css`: el menú inicial. Las pantallas se cambian agregando o quitando la clase CSS `none` con jQuery (`unJugador`, `dosJugador`, `instrucciones`, `regresar*`). Los botones "JUGAR" enlazan a las dos páginas del juego.
- `game/unjugador/` (un jugador, `game.html`, canvas de 1000×700) y `game/2jugadores/` (cooperativo, `game2.html`, canvas de 1200×700) son copias del mismo motor. Comparten `game/balas.js` para orientar las balas; los demás arreglos normalmente hay que aplicarlos en las dos carpetas.

Cada carpeta del juego carga sus scripts en este orden como variables globales (sin módulos), y el orden importa:
0. `../balas.js`: dibuja el sprite de la bala orientado según su dirección.
1. `classes.js`: funciones constructoras (`Board`, `Player`/`Player2`, los enemigos `Vampiros`/`Lobos`/`Momia`, las balas `Bala`/`BalaIzq`/`BalaUp`/`BalaDown`). Usan las globales `canvas`, `ctx`, `player` y `player2`.
2. `helpers.js`: funciones para generar y dibujar cada tipo de entidad, colisión AABB (`isTouching`, con un margen interno de 20px), `checkColition`, el HUD (`drawScore`, `drawlive`) y `gameOver`, que detiene el intervalo y cambia el audio `#sound` a la música de muerte.
3. `declare.js`: crea el canvas/ctx y el estado global (`board`, `player(s)`, `frames`, los arrays de enemigos, `balas`, `score`, `life`).
4. `listeners.js`: entrada de teclado.
5. `index.js`: en `window.onload`, ejecuta `update()` con `setInterval` a 120 fps. Los enemigos aparecen cada 100 frames.

Diferencias entre los dos modos:
- Un jugador: las flechas mueven, WASD dispara en cuatro direcciones, 3 vidas, incluye momias.
- Dos jugadores: J1 usa WASD + `G` para disparar a la derecha, J2 usa las flechas + Espacio para disparar a la izquierda. Comparten 5 vidas. No hay momias ni balas hacia arriba o abajo.

Detalles a tener en cuenta antes de cambiar la jugabilidad:
- Todos los tipos de bala van al mismo array `balas`; `drawBalas` las mueve y dibuja una vez por actualización. El sprite original apunta a la izquierda y `game/balas.js` lo orienta según su dirección.
- Las entidades se mueven dentro de `draw()`, y las que salen de la pantalla nunca se eliminan de sus arrays.
- `checkColition` hace `splice` en los arrays mientras los recorre con `forEach`.

## Rutas de los assets

La carpeta se llama `Images/` (con I mayúscula). Las páginas del juego la referencian como `../../Images/...`. Algunos nombres de archivo tienen espacios o puntos de más (`blueizq .png`, `vampiro tira.png`, `Bill_Bala_New_Super_Mario_Bros..png`), así que hay que copiarlos exactamente. `index.html` enlaza el favicon como `images/...` en minúscula, lo que falla en sistemas de archivos que distinguen mayúsculas. La música está en `music/`.
