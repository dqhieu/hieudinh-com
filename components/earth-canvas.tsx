'use client'

import { useEffect, useRef } from 'react'
import { animate, noise, prepare, smooth, threshold } from './dither'

const CELL = 3

/** The top of a slowly turning, dithered planet. */
export function EarthCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    return animate(canvas, (time) => {
      const { ctx, width, height, dark } = prepare(canvas)
      const [land, sea, shade] = dark
        ? ['#a9dcff', '#2368b8', '#17375f']
        : ['#a3d8fb', '#2f78cc', '#1c3764']
      const radius = Math.max(width * 0.68, 400)
      const cx = width / 2
      const cy = 24 + radius

      for (let y = 0; y * CELL < height; y++) {
        for (let x = 0; x * CELL < width; x++) {
          const dx = (x * CELL - cx) / radius
          const dy = (y * CELL - cy) / radius
          const d = dx * dx + dy * dy
          if (d > 1) continue
          const dz = Math.sqrt(1 - d)
          const turn = Math.atan2(dx, dz) + time * 0.02
          const lat = Math.asin(dy)
          const ground = noise(turn * 2.4 + 9, lat * 3.6 + 30) * 0.7 + noise(turn * 8, lat * 10 + 5) * 0.3
          const cloud = noise(turn * 5 + 70, lat * 16 + 12)
          const isLand = ground > 0.47
          const light = smooth(-0.75, 0.35, dx) * (0.35 + 0.65 * smooth(0, 0.5, dz))
          const limit = threshold(x, y)

          if (cloud > 0.9 && light > 0.5) ctx.fillStyle = '#ffffff'
          else if (isLand) {
            if (light * 1.05 > limit) ctx.fillStyle = land
            else if (light + 0.35 > limit) ctx.fillStyle = sea
            else continue
          } else if (0.3 + light * 0.75 > limit) ctx.fillStyle = light > 0.3 ? sea : shade
          else continue
          ctx.fillRect(x * CELL, y * CELL, CELL, CELL)
        }
      }
    })
  }, [])

  return <canvas ref={ref} className="block h-full w-full" aria-hidden="true" />
}
