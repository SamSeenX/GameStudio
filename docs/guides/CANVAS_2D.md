# 2D HTML5 Canvas Guide

When a user asks for a **2D game**, switch from Three.js to pure **HTML5 Canvas (2D context)** while keeping the same Vite setup, 200-line rule, mobile controls, haptics, and Web Audio SFX.

## 1. Crisp High-DPI Canvas Setup

Without DPR scaling, 2D games look blurry on phones and Retina laptops.

```js
const dpr = Math.min(window.devicePixelRatio || 1, 2)
function resize() {
  canvas.width = Math.floor(window.innerWidth * dpr)
  canvas.height = Math.floor(window.innerHeight * dpr)
  canvas.style.width = `${window.innerWidth}px`
  canvas.style.height = `${window.innerHeight}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}
```

Draw using CSS pixel coordinates (`window.innerWidth`, `window.innerHeight`) and let `ctx.setTransform` keep edges razor sharp.

## 2. Reuse the Existing GameStudio Modules

You do not need to rebuild the core loop or controls for 2D:
- **Loop:** `src/core/loop.js` (fixed `1/60s` step + clamped `dt`)
- **Input & Mobile Joystick:** `src/core/input.js` + `src/ui/touchControls.js` (`x` and `z` axes map cleanly to 2D `x` and `y`!)
- **State Machine:** `src/core/gameState.js` (`MENU`, `PLAYING`, `PAUSED`, `GAME_OVER`)
- **Pooling:** `src/systems/pool.js` (reuse bullets, particles, coins)
- **Haptics & SFX:** `src/systems/haptics.js` + `src/systems/audio.js`

## 3. Simple Fast Collision Checks

- **Circle vs Circle (best for coins, bullets, players):**
  ```js
  const dx = a.x - b.x
  const dy = a.y - b.y
  const hit = dx * dx + dy * dy <= (a.r + b.r) * (a.r + b.r)
  ```
  Comparing squared distances avoids slow `Math.sqrt()`.
- **AABB Box vs Box (best for platforms, walls):**
  ```js
  const hit =
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  ```

## 4. 60 FPS Tips for 2D Canvas

- Clear only with `ctx.clearRect(0, 0, width, height)` once per frame.
- Avoid creating new gradients or `shadowBlur` inside tight loops on mobile (pre-render static sprites to an offscreen canvas if needed).
- Cull off-screen tiles and enemies before calling `ctx.drawImage()` or `ctx.fillRect()`.
- Use [ZenIMG](https://github.com/SamSeenX/ZenIMG) for crisp 2D sprites, icons, and tile graphics.
