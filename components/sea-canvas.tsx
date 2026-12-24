'use client'

import { useEffect, useRef } from 'react'
import { animate, noise, prepare, smooth, threshold } from './dither'

const CELL = 3
const COLORS = {
  dark: { deep: '#1f4f94', mid: '#54a2ff', warm: '#f0946c' },
  light: { deep: '#8db8f0', mid: '#2f7be0', warm: '#d9734c' },
}

/** A dithered sea at the end of the page, with a low sun and its reflection. */
export function HorizonCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    return animate(canvas, (time) => {
      const { ctx, width, height, dark } = prepare(canvas)
      const palette = dark ? COLORS.dark : COLORS.light
      const horizon = Math.round((height * 0.46) / CELL) * CELL
      const cx = width / 2
      const radius = Math.min(height * 0.4, 84)

      for (let y = 0; y * CELL < height; y++) {
        const py = y * CELL
        const depth = (py - horizon) / (height - horizon)
        for (let x = 0; x * CELL < width; x++) {
          const px = x * CELL
          const limit = threshold(x, y)
          const dx = (px - cx) / radius
          if (py < horizon) {
            const d = Math.hypot(dx, (py - horizon) / radius)
            const sun = d < 1 ? 0.62 + 0.36 * ((horizon - py) / radius) : 0.3 * Math.exp(-(d - 1) * 4) - 0.02
            if (sun < limit) continue
            ctx.fillStyle = palette.warm
          } else {
            // Ripples widen toward the viewer.
            const scale = 0.25 + depth
            const ripple = noise(px / (70 * scale) + 40, depth ** 0.6 * 15 - time * 0.35)
            const side = 1 - 0.65 * smooth(0.3, 1, Math.abs(px - cx) / (width / 2)) * (1 - depth)
            const density = (0.14 + 0.66 * smooth(0.35, 0.8, ripple)) * side
            if (density < limit) continue
            const path = Math.exp(-((dx / (0.55 + depth * 0.9)) ** 2)) * smooth(0.4, 0.65, ripple)
            const pick = threshold(x + 3, y + 5)
            ctx.fillStyle = path > pick ? palette.warm : ripple > pick ? palette.mid : palette.deep
          }
          ctx.fillRect(px, py, CELL, CELL)
        }
      }
    })
  }, [])

  return <canvas ref={ref} className="block h-full w-full" aria-hidden="true" />
}
