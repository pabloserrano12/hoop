# 🧬 BioArena

Juego multijugador para repasar **Tema 1: El cuerpo humano (3º ESO)**.
Hasta 30 jugadores, misma pregunta para todos a la vez, ranking tras cada pregunta,
temario consultable en la sala de espera y repaso de fallos al final.

Sin dependencias: solo necesita Node 18 o superior.

## Probar en local
```
node server.js
```
Abre http://localhost:3000 (para probar con varios jugadores, abre varias pestañas).

## Publicar
1. Sube esta carpeta a un repositorio de GitHub.
2. En https://render.com → **New → Web Service** → elige el repositorio.
   - Runtime: **Node**
   - Build Command: *(vacío o `echo ok`)*
   - Start Command: `node server.js`
   - Plan: Free
   (También vale **New → Blueprint**: Render lee `render.yaml`.)
3. Cuando termine, Render te da una URL (`https://bioarena-xxxx.onrender.com`). Esa es la del juego.

⚠️ El plan gratuito de Render "duerme" el servicio tras ~15 min sin visitas y tarda
**30-60 s** en despertar. Abre la URL unos minutos antes de jugar. Si el servicio se
reinicia, las partidas en curso se pierden (se crean de nuevo en segundos).

## Cómo se juega
- El anfitrión crea la partida y comparte el **código** o el **enlace** (botón "Copiar enlace").
- En la sala de espera se puede leer el temario; se cierra al empezar.
- Puntos: 500 por acertar + hasta 500 por rapidez + bonus de racha (hasta +200).
- Teclas 1-4 o A-D para responder desde el ordenador.

## Editar preguntas
Están en `questions.js` (`Q(tema, pregunta, correcta, [3 incorrectas], explicación)`).
El temario visible está en `public/index.html` (constante `SYL`).
