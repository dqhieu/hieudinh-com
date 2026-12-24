'use client'

import { useEffect, useRef } from 'react'
import { animate, prepare, smooth, threshold } from './dither'

const CELL = 3
/** Cloud tones run from the shaded base to the lit top. */
const COLORS = {
  dark: { sky: '#1f4f94', cloud: ['#1c4076', '#2f6fc4', '#54a2ff', '#a9d6ff', '#eaf6ff'] },
  light: { sky: '#5aa2f2', cloud: ['#5f9fe8', '#94c1f6', '#c9e1fc', '#f3f9ff', '#ffffff'] },
}

/** Circles as [x, y, radius], resting on a flat base at y = 0. */
const SHAPES = {
  tall: [[-46, -9, 15], [-25, -20, 21], [4, -31, 27], [31, -18, 20], [51, -8, 13]],
  wide: [[-58, -8, 12], [-38, -15, 17], [-12, -23, 22], [16, -17, 19], [38, -20, 17], [59, -8, 12]],
  small: [[-22, -7, 10], [-6, -14, 14], [14, -9, 12]],
}

/** Back to front. Closer clouds are larger and drift faster. */
const CLOUDS: { shape: keyof typeof SHAPES; x: number; base: number; scale: number; speed: number }[] = [
  { shape: 'small', x: 300, base: 62, scale: 0.9, speed: 2 },
  { shape: 'wide', x: 800, base: 56, scale: 0.7, speed: 2.4 },
  { shape: 'small', x: 565, base: 112, scale: 1, speed: 3 },
  { shape: 'tall', x: 130, base: 124, scale: 1.05, speed: 4 },
  { shape: 'wide', x: 420, base: 134, scale: 1, speed: 4.6 },
  { shape: 'tall', x: 690, base: 130, scale: 1.3, speed: 5.4 },
]
const LOOP = 960

/** Dithered clouds drifting across the top of the page. They rise near the pointer. */
export function CloudCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const pointer = { x: -999, strength: 0, target: 0 }

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.target = event.clientY < box.bottom + 40 && event.clientY >= 0 ? 1 : 0
    }

    const draw = (time: number) => {
      const { ctx, width, height, dark } = prepare(canvas)
      const palette = dark ? COLORS.dark : COLORS.light
      const fit = height / 164
      pointer.strength += (pointer.target - pointer.strength) * 0.12

      ctx.fillStyle = palette.sky
      for (let y = 0; y * CELL < height; y++) {
        const density = 0.62 * (1 - smooth(0.05, 1, (y * CELL) / height))
        for (let x = 0; x * CELL < width; x++) {
          if (density > threshold(x, y)) ctx.fillRect(x * CELL, y * CELL, CELL, CELL)
        }
      }

      for (const cloud of CLOUDS) {
        const scale = cloud.scale * fit
        const reach = 80 * scale
        const cx = ((cloud.x * fit + time * cloud.speed) % (LOOP * fit)) - reach
        if (cx - reach > width) continue
        const lift = pointer.strength * 10 * Math.exp(-(((cx - pointer.x) / 110) ** 2))
        const base = Math.round((cloud.base * fit - lift) / CELL)
        const left = Math.max(0, Math.floor((cx - reach) / CELL))
        const right = Math.min(Math.ceil(width / CELL), Math.ceil((cx + reach) / CELL))
        const top = Math.max(0, base - Math.ceil((62 * scale) / CELL))

        for (let y = top; y < base; y++) {
          const dy = ((y - base) * CELL) / scale
          for (let x = left; x < right; x++) {
            const dx = (x * CELL - cx) / scale
            // The puff that bulges closest to the viewer decides the shading.
            let front = 0
            let light = 0
            for (const [px, py, r] of SHAPES[cloud.shape]) {
              const nx = (dx - px) / r
              // Squash the lower half so every puff reaches the flat base.
              const ny = ((dy - py) / r) * (dy > py ? 0.6 : 1)
              const bulge = 1 - nx * nx - ny * ny
              if (bulge > 0 && bulge * r > front) {
                front = bulge * r
                light = 0.52 - ny * 0.42 - nx * 0.18
              }
            }
            if (!front) continue
            const tone = Math.min(1, Math.max(0, light - 0.3 * smooth(-14, 0, dy))) * 4
            const step = Math.floor(tone)
            ctx.fillStyle = palette.cloud[Math.min(4, step + (tone - step > threshold(x, y) ? 1 : 0))]
            ctx.fillRect(x * CELL, y * CELL, CELL, CELL)
          }
        }
      }
    }

    window.addEventListener('pointermove', move, { passive: true })
    const stop = animate(canvas, draw)
    return () => {
      window.removeEventListener('pointermove', move)
      stop()
    }
  }, [])

  return <canvas ref={ref} className="block h-[134px] w-full sm:h-[164px]" aria-hidden="true" />
}
