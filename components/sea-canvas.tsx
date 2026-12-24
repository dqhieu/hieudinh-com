'use client'

import { useEffect, useRef } from 'react'
import { animate, noise, prepare, smooth, threshold } from './dither'

const CELL = 3
const COLORS = {
  dark: { deep: '#1f4f94', mid: '#54a2ff', warm: '#f0946c' },
  light: { deep: '#8db8f0', mid: '#2f7be0', warm: '#d9734c' },
}

/** A dithered swell of overlapping waves. It lifts near the pointer. */
export function SwellCanvas() {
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
      pointer.strength += (pointer.target - pointer.strength) * 0.12
      const rows = Math.ceil(height / CELL)
      const waves = [0, 1, 2]

      for (let x = 0; x * CELL < width; x++) {
        const px = x * CELL
        const lift = pointer.strength * 14 * Math.exp(-(((px - pointer.x) / 90) ** 2))
        // Crest heights from back to front. Each wave drifts at its own speed.
        const crests = waves.map((k) => {
          const long = Math.sin(px / (128 - k * 18) + k * 2.4 + time * (0.16 + k * 0.05)) * (15 + k * 2)
          const short = Math.sin(px / (57 + k * 8) + k * 4.1 - time * 0.21) * 5
          return height * (0.02 + k * 0.27) + long + short - lift
        })
        const glow = smooth(0.45, 0.72, noise(px / 170 + 3, time * 0.05) * 0.5 + (px / width) * 0.5)

        for (let y = 0; y < rows; y++) {
          const py = y * CELL
          let front = -1
          for (const k of waves) if (py >= crests[k]) front = k
          if (front < 0) continue
          const below = (py - crests[front]) / (height * 0.36)
          const crest = Math.exp(-below * 2.4)
          const fade = 1 - smooth(0.66, 1, py / height)
          const density = (0.03 + crest * 0.68) * fade
          if (density < threshold(x, y)) continue
          const pick = threshold(x + 3, y + 5)
          const warm = glow * smooth(0.35, 0.9, crest) * [0, 0.35, 0.95][front]
          ctx.fillStyle = warm > pick ? palette.warm : crest * 1.25 > pick ? palette.mid : palette.deep
          ctx.fillRect(px, py, CELL, CELL)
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

/** The same sea at the end of the page, with a low sun and its reflection. */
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
