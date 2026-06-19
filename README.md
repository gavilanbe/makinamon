# 🤖 Makinamon

Demo jugable inspirada en Pokémon Oro/Plata (Game Boy Color), pero con criaturas máquina originales: los **Makinamon**. Pixel art propio, fuente bitmap 5×7 y música chiptune generada con WebAudio. ¡Atrapa robots y combate por turnos!

## ✨ Características

- 🎨 Estética Game Boy Color auténtica: resolución interna 160×144 escalada con `image-rendering: pixelated`.
- 🔬 **Laboratorio del Prof. Biela**: elige tu inicial entre **FLAMOTOR** (fuego), **AQUABOT** (agua) o **VEGETRON** (planta).
- 🏘️ **Pueblo Engranaje**: mapa explorable con casas, carteles y caminos.
- 🌿 Hierba alta con encuentros aleatorios contra Makinamon salvajes (**TUERKIN**, **VOLTIN**).
- ⚔️ Combate por turnos estilo GSC: LUCHAR (2 movimientos) o HUIR.
- 💬 Diálogos, menús y curación al hablar con el profesor.
- 🎵 Música chiptune por WebAudio (se puede silenciar).
- 🛠️ Modos de depuración por URL (`?starter=0`, `?battle`).

## 🚀 Cómo jugar / ejecutar

No necesita servidor ni dependencias. Abre el archivo en tu navegador:

```
open index.html
```

O sírvelo localmente si lo prefieres:

```
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## 🎮 Controles

| Tecla | Acción |
|---|---|
| ← ↑ ↓ → | Moverse / mover cursor |
| Z / Enter | Aceptar, hablar |
| X | Cancelar |
| M | Música on/off |

Extras de depuración: `index.html?starter=0` (empieza con FLAMOTOR), `index.html?battle` (salta a un combate).

## 🛠️ Tecnología

- JavaScript puro (vanilla), sin frameworks ni build.
- Canvas 2D para el renderizado pixel art.
- WebAudio API para la música chiptune.
- Sprites y fuente bitmap definidos a mano en `sprites.js`.

## 📦 Parte de mi colección de juegos

Uno más de mis juegos hobby. ¡Disfruta! 🎮
