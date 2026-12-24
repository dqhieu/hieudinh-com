'use client'

import { useEffect, useRef } from 'react'
import { animate, noise, prepare, smooth, threshold } from './dither'

const CELL = 3
const COLORS = {
  dark: { deep: '#1f4f94', mid: '#54a2ff', warm: '#f0946c' },
  light: { deep: '#1c2f5e', mid: '#2f7be0', warm: '#d9734c' },
}

/** The dithered paint dripping from the top of the page. It swells near the pointer. */
export function DripCanvas() {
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
      pointer.strength += (pointer.target - pointer.strength) * 0.15
      const columns = Math.ceil(width / CELL)
      const rows = Math.ceil(height / CELL)

      for (let x = 0; x < columns; x++) {
        const px = x * CELL
        // A slow curtain, plus narrow drips that hang from it.
        const curtain = noise(x * 0.028 + 4, time * 0.06)
        const drip = noise(x * 0.11 + 20, time * 0.1) ** 3
        const thin = noise(x * 0.3 + 7, time * 0.05) ** 5
        const right = 0.8 + 0.35 * (px / Math.max(width, 1))
        const swell = pointer.strength * 0.22 * Math.exp(-(((px - pointer.x) / 60) ** 2))
        const edge = (0.34 + curtain * 0.24 + drip * 0.62 + thin * 0.4) * right + swell
        const warmth = noise(x * 0.045 + 50, time * 0.04) * 0.7 + (px / width) * 0.3

        for (let y = 0; y < rows; y++) {
          const depth = y / rows / edge
          if (depth > 1) break
          const limit = threshold(x, y)
          const density = depth < 0.5 ? 0.74 - depth * 0.4 : 0.54 - (depth - 0.5) * 0.6
          if (density < limit) continue
          const warm = smooth(0.6, 0.85, warmth) * smooth(0.35, 1, depth) + smooth(0.9, 1, depth) * 0.25
          const deep = 1 - smooth(0, 0.55, depth)
          const pick = threshold(x + 3, y + 5)
          ctx.fillStyle = warm > pick ? palette.warm : deep > pick ? palette.deep : palette.mid
          ctx.fillRect(px, y * CELL, CELL, CELL)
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
