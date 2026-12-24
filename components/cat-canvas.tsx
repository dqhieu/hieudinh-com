'use client'

import { useEffect, useRef } from 'react'
import { animate, prepare, smooth, threshold } from './dither'

const CELL = 3
const SKY = { dark: '#1f4f94', light: '#5aa2f2' }
const INK = '#0b1730'

type Coat = { fur: string; shade: string; light: string }
const COATS = {
  orange: { fur: '#f39b6d', shade: '#cf683f', light: '#ffe6d6' },
  blue: { fur: '#8fc0f5', shade: '#548cd0', light: '#e2f0ff' },
  white: { fur: '#f3f7fc', shade: '#b9cde6', light: '#ffffff' },
}

/*
 * Pixel maps. o outline, b fur, s stripe, l light fur, p pink, e eye.
 * SITTING is the left half and gets mirrored.
 */
const SITTING = [
  '..oo......',
  '..obo.....',
  '..obbo....',
  '..obpbo...',
  '..obppbooo',
  '..obbbbbsb',
  '.obbbbbbsb',
  '.obbbbbbbb',
  '.obbeebbbb',
  '.obbeebbbb',
  '.obbeebbll',
  '.osbbbbllp',
  '.obbbbbllo',
  '..obbbblll',
  '...ooobbbb',
  '....obbbll',
  '....obbbll',
  '...obbbbll',
  '...obbbbll',
  '..osbbbbll',
  '..obbbbbbl',
  '..osbbobbb',
  '..obbbobbb',
  '..obllobll',
  '...ooooooo',
].map((half) => half + Array.from(half).reverse().join(''))

const WALKING = [
  '....................oo.....oo..',
  '...................obbo...obbo.',
  '...................obpbooobpbo.',
  '...................obbbbsbbbbo.',
  '..................obbbbbsbbbbbo',
  '..................obbbebbbbebbo',
  '..................obbbebbbbebbo',
  '...ooooooooooooooosbbbblplbbbso',
  '..obbbsbbbsbbbsbbbobbbblllbbbo.',
  '.obbbbsbbbsbbbsbbbbooobbbbboo..',
  '.obbbbsbbbsbbbsbbbbbbbooooo....',
  '.obbbbbbbbbbbbbbbbbbbbbo.......',
  '.obbbbbbbbbbbbbbbbbbbbbo.......',
  '.obbbbllllllllllllbbbbbo.......',
]
const LEGS = 6

const SLEEPING = [
  '....oo....oo............',
  '...obbo..obbo..ooooo....',
  '...obpboobpbooobbbbboo..',
  '..obbbbsbsbbbobsbbbsbbo.',
  '..obbbbbbbbbbobsbbbsbbbo',
  '..obooobbooobobbbbbbbbbo',
  '..obbbblplbbbobbbbbbbbbo',
  '...obbblllbbobbbbbbbbbbo',
  '..obboooooooobbbbbbbbbbo',
  '..obllbbbbbbbbbbbbbsbsbo',
  '...oooooooooooooooooooo.',
]

const ZED = ['zzz', '..z', '.z.', 'z..', 'zzz']

/** Pixel cats under the nav. One walks to the pointer, the others watch it. */
export function CatCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const pointer = { x: 0, near: false }
    const walker = { x: 0.34, facing: 1, last: 0 }

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = (event.clientX - box.left) / CELL
      pointer.near =
        event.clientY >= 0 && event.clientY < box.bottom + 40 && event.clientX > box.left && event.clientX < box.right
    }

    const draw = (time: number) => {
      const { ctx, width, height, dark } = prepare(canvas)
      const columns = Math.ceil(width / CELL)
      const rows = Math.ceil(height / CELL)
      const floor = rows - 7

      const dot = (x: number, y: number, color: string) => {
        ctx.fillStyle = color
        ctx.fillRect(Math.round(x) * CELL, Math.round(y) * CELL, CELL, CELL)
      }

      const paint = (map: string[], left: number, top: number, coat: Coat, flip = false) => {
        map.forEach((line, y) => {
          for (let x = 0; x < line.length; x++) {
            const mark = line[flip ? line.length - 1 - x : x]
            if (mark === '.') continue
            const cellX = Math.round(left) + x
            // Dither some shade into the lower half, so the fur matches the page.
            const shaded = 0.42 * smooth(0.45, 1, y / map.length) > threshold(cellX, top + y)
            dot(
              cellX,
              top + y,
              mark === 'o' || mark === 'e'
                ? INK
                : mark === 'p'
                  ? '#ff9fb2'
                  : mark === 'l'
                    ? coat.light
                    : mark === 's' || shaded
                      ? coat.shade
                      : coat.fur
            )
          }
        })
      }

      /** A two cell thick tail with an outline, following a curve from 0 to 1. */
      const tail = (curve: (t: number) => [number, number], coat: Coat) => {
        const points = Array.from({ length: 28 }, (_, index) => curve(index / 27))
        for (const [x, y] of points) {
          for (let dx = -1; dx <= 2; dx++) for (let dy = -1; dy <= 2; dy++) dot(x + dx, y + dy, INK)
        }
        points.forEach(([x, y], index) => {
          const color = index > 23 ? coat.light : index % 8 > 5 ? coat.shade : coat.fur
          for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) dot(x + dx, y + dy, color)
        })
      }

      const sit = (left: number, coat: Coat, phase: number, side: 1 | -1) => {
        const top = floor - SITTING.length
        const swish = Math.sin(time * 1.6 + phase) * 3
        const root = left + (side > 0 ? 16 : 2)
        tail((t) => [root + side * (t * 9 - t * t * 2 + t * t * swish * 0.4), floor - 4 - t * t * (11 + swish)], coat)
        paint(SITTING, left, top, coat)

        const blink = (time + phase * 1.7) % 4.3 < 0.15
        const look = pointer.near ? Math.sign(Math.round((pointer.x - left - 10) / 12)) : 0
        for (const eye of [4, 14]) {
          for (let y = 8; y <= 10; y++) {
            for (let x = 0; x < 2; x++) dot(left + eye + x, top + y, blink ? (y === 9 ? INK : coat.fur) : INK)
          }
          // The glint slides toward the pointer.
          if (!blink) dot(left + eye + (look > 0 ? 1 : 0), top + 8, '#ffffff')
        }
      }

      // Sky above the floor, and a thin dithered floor below it.
      for (let y = 0; y < rows; y++) {
        const density = y < floor ? 0.62 - 0.5 * smooth(0, 1, y / floor) : 0.6 * (1 - (y - floor) / 6)
        for (let x = 0; x < columns; x++) {
          if (density > threshold(x, y)) dot(x, y, dark ? SKY.dark : SKY.light)
        }
      }

      // The walking cat strolls back and forth, or heads for the pointer.
      const bodyWidth = WALKING[0].length
      const range = columns - bodyWidth
      const elapsed = Math.min(0.1, Math.max(0, time - walker.last))
      walker.last = time
      let walkX = walker.x * range
      const target = pointer.near ? pointer.x - bodyWidth / 2 : walker.facing > 0 ? range * 0.97 : range * 0.03
      const gap = Math.min(range, Math.max(0, target)) - walkX
      const walking = time > 0 && Math.abs(gap) > 2
      if (walking) {
        walker.facing = Math.sign(gap)
        walkX += walker.facing * Math.min(Math.abs(gap), elapsed * (pointer.near ? 22 : 8))
        walker.x = walkX / range
      } else if (!pointer.near && time > 0) {
        walker.facing *= -1
      }

      const flip = walker.facing < 0
      const stride = walking ? time * (pointer.near ? 13 : 7) : 0
      const bob = walking && Math.sin(stride * 2) > 0.3 ? 1 : 0
      const top = floor - WALKING.length - LEGS + 1 - bob
      const at = (x: number) => Math.round(walkX) + (flip ? bodyWidth - 1 - x : x)
      const wag = Math.sin(time * 2.4) * 2
      tail((t) => [at(3 - t * 5 + t * t * wag) - (flip ? 1 : 0), top + 9 - t * 13], COATS.orange)
      ;[3, 8, 15, 20].forEach((x, index) => {
        const swing = Math.round(Math.sin(stride + (index % 2) * Math.PI + (index > 1 ? 0.8 : 0)) * 1.6)
        const lifted = walking && Math.cos(stride + (index % 2) * Math.PI + (index > 1 ? 0.8 : 0)) > 0.5 ? 1 : 0
        const from = top + WALKING.length
        for (let y = from - 1; y < floor - lifted; y++) {
          const lean = y > from + 1 ? swing : 0
          const last = y === floor - lifted - 1
          for (let dx = -1; dx <= 3; dx++) {
            const edge = dx === -1 || dx === 3 || last
            const paw = y === floor - lifted - 2
            const far = index % 2 === 1
            dot(at(x + dx + lean), y, edge ? INK : paw ? COATS.orange.light : far ? COATS.orange.shade : COATS.orange.fur)
          }
        }
      })
      paint(WALKING, walkX, top, COATS.orange, flip)

      const wide = columns > 180
      sit(Math.round(columns * (wide ? 0.62 : 0.6)), COATS.white, 0, 1)
      if (wide) sit(Math.round(columns * 0.8), COATS.blue, 2, 1)

      const bed = Math.round(columns * (wide ? 0.12 : 0.08))
      const sleeperTop = floor - SLEEPING.length
      paint(SLEEPING, bed, sleeperTop, COATS.blue)
      for (let index = 0; index < 2; index++) {
        const t = (time * 0.28 + index * 0.5) % 1
        if (t > 0.88) continue
        ZED.forEach((line, y) => {
          Array.from(line).forEach((mark, x) => {
            if (mark === 'z') {
              dot(bed + 12 + index * 2 + t * 5 + x, sleeperTop - 5 - t * 9 + y, dark ? '#eaf6ff' : '#1d4f9a')
            }
          })
        })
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
