<div align="center">

<img src="docs/screenshots/01-title.png" width="640" alt="MAKINAMON · Versión Máquina">

# 🤖 MAKINAMON · Versión Máquina

**Atrapa robots, entrena criaturas máquina y combate por turnos en un mundo Game Boy Color.**

[![▶ Jugar ahora](https://img.shields.io/badge/%E2%96%B6-Jugar%20ahora-brightgreen?style=for-the-badge)](https://gavilanbe.github.io/makinamon/)

![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Canvas 2D](https://img.shields.io/badge/Render-Canvas%202D-blueviolet?style=flat-square)
![Estilo GBC](https://img.shields.io/badge/Estilo-Game%20Boy%20Color-9bbc0f?style=flat-square)
![License MIT](https://img.shields.io/badge/Licencia-MIT-green?style=flat-square)

</div>

---

## 🕹️ Qué es esto

**MAKINAMON · Versión Máquina** es una demo jugable de RPG monster-catching inspirada en Pokémon Oro/Plata (Game Boy Color), pero con criaturas máquina originales: los **Makinamon**. 🤖

Todo está hecho a mano: pixel art propio, una fuente bitmap 5×7 dibujada píxel a píxel y música chiptune generada en tiempo real con la WebAudio API. La pantalla emula la resolución interna nativa de la consola (160×144) escalada con `image-rendering: pixelated` dentro de una carcasa de Game Boy. Sin frameworks, sin build, sin dependencias.

Explora el laboratorio, elige tu inicial, sal al pueblo, atraviesa la hierba alta y enfréntate a Makinamon salvajes en combates por turnos con animaciones de ataque, barras de vida y todo. ⚙️

## 📖 La historia

Eres un nuevo entrenador en el **PUEBLO ENGRANAJE**. El excéntrico **PROF. BIELA** investiga a los Makinamon, criaturas máquina llenas de vida cuyo corazón es un **MAKINÚCLEO**.

En su laboratorio te espera tu primera gran decisión: elegir un inicial entre tres MAKINÚCLEOS sobre la mesa. Una vez registrado a tu nombre, el profesor te envía a la **hierba alta** del norte del pueblo para poner a prueba a tu compañero contra Makinamon salvajes. Si tu criatura se debilita, vuelves corriendo al laboratorio, donde el profesor la engrasa y la deja en plena forma de nuevo. 🔧

## 🎮 Cómo se juega

| Tecla | Acción |
|---|---|
| ← ↑ ↓ → | Moverse por el mapa / mover el cursor en los menús |
| Z / Enter | Aceptar, hablar, confirmar, avanzar diálogos |
| X | Cancelar / volver |
| M | Música on/off 🎵 |

> 🛠️ **Atajos de depuración por URL:** `?starter=0` empieza la partida con FLAMOTOR ya elegido, y `?battle` salta directamente a un combate.

## 📸 Capturas

| Explorando el pueblo | ¡Combate por turnos! |
|:---:|:---:|
| <img src="docs/screenshots/02-play.png" width="380" alt="Exploración"> | <img src="docs/screenshots/03-action.png" width="380" alt="Combate"> |

## ▶️ Jugar

🎮 **Juega ahora mismo en el navegador:** **[gavilanbe.github.io/makinamon](https://gavilanbe.github.io/makinamon/)**

¿Prefieres ejecutarlo en local? No necesita build ni dependencias, solo un servidor estático:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## 🛠️ Bajo el capó

- **JavaScript puro (vanilla)**, sin frameworks ni paso de build.
- **Canvas 2D** a resolución nativa 160×144, con `imageSmoothingEnabled = false` y escalado pixelado para una imagen GBC nítida.
- **Pixel art a mano** en `sprites.js`: sprites definidos como arrays de strings donde cada carácter es un color de paleta, más sus reflejos y animaciones de caminado.
- **Fuente bitmap 5×7** dibujada glifo a glifo (incluye Ñ, ¿, ¡ y vocales acentuadas) para todos los textos en pantalla.
- **Música chiptune con WebAudio API**: dos canales (onda cuadrada + triángulo) secuenciados a mano, con temas distintos para el pueblo y el combate, además de efectos de sonido (golpes, gritos de criatura, encuentros).
- **Motor de juego propio**: máquina de estados (título / exploración / combate), sistema de mapas por tiles, diálogos paginados con efecto máquina de escribir, menús, fundidos y combate por turnos con cálculo de daño y animaciones de ataque por tipo (fuego, agua, planta, chispa).

## 📦 Créditos

Publicado por [@gavilanbe](https://github.com/gavilanbe). 🎮

## 📄 Licencia

[MIT](LICENSE)
