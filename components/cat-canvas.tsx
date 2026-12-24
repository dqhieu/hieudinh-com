'use client'

import { useEffect, useRef } from 'react'
import { drawReaction, poseOf, randomReaction, type Pose, type Reaction } from './cat-reactions'
import { animate, prepare, smooth, threshold } from './dither'
import { drawRooftop, drawSnow } from './rooftop'

const CELL = 3
/** Cats use finer pixels than the rooftop, which keeps them small. */
const CAT = 2
const INK = '#0b1730'

type Coat = { fur: string; shade: string; light: string }
const COATS = {
  orange: { fur: '#f39b6d', shade: '#cf683f', light: '#ffe6d6' },
  blue: { fur: '#8fc0f5', shade: '#548cd0', light: '#e2f0ff' },
  white: { fur: '#f3f7fc', shade: '#b9cde6', light: '#ffffff' },
  cream: { fur: '#f6d9a4', shade: '#d3a866', light: '#fff6e4' },
  gray: { fur: '#a3abbd', shade: '#737d94', light: '#e8ecf4' },
  cocoa: { fur: '#a9785c', shade: '#7c5140', light: '#f0dccb' },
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

/** Positions run from 0 to 1 across the header. Cats marked wide only fit on larger screens. */
const SITTERS: { x: number; coat: Coat; side: 1 | -1; wide?: boolean }[] = [
  { x: 0.24, coat: COATS.cream, side: 1, wide: true },
  { x: 0.44, coat: COATS.gray, side: -1 },
  { x: 0.58, coat: COATS.white, side: 1 },
  { x: 0.7, coat: COATS.blue, side: 1, wide: true },
  { x: 0.93, coat: COATS.cocoa, side: -1, wide: true },
]
const SLEEPERS: { x: number; coat: Coat; wide?: boolean }[] = [
  { x: 0.08, coat: COATS.blue },
  { x: 0.82, coat: COATS.white, wide: true },
]
type Walker = { x: number; facing: number; coat: Coat; speed: number; follows: boolean; wide?: boolean }

/**
 * Pixel cats on a rooftop. The orange one walks to the pointer, the sitting
 * ones watch it, and each one reacts when tapped.
 */
export function CatCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const pointer = { x: 0, near: false }
    const walkers: Walker[] = [
      { x: 0.86, facing: -1, coat: COATS.gray, speed: 7, follows: false, wide: true },
      { x: 0.32, facing: 1, coat: COATS.orange, speed: 11, follows: true },
    ]
    let last = 0

    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const reactions = new Map<object, Reaction>()
    /** Where each cat was last drawn, in cat pixels, so taps can find it. */
    let spots: { cat: object; x: number; y: number; width: number; height: number }[] = []
    let settle = 0

    /** The cat under a tap, the front one if two overlap. Near misses count, since the cats are small. */
    const catAt = (event: MouseEvent) => {
      const box = canvas.getBoundingClientRect()
      const x = (event.clientX - box.left) / CAT
      const y = (event.clientY - box.top) / CAT
      const near = spots
        .map(({ cat, ...spot }) => ({
          cat,
          dx: Math.max(0, Math.abs(x - spot.x) - spot.width / 2),
          dy: Math.max(0, Math.abs(y - spot.y) - spot.height / 2),
        }))
        .filter(({ dx, dy }) => dx < 6 && dy < 8)
        .reverse()
      return near.sort((a, b) => a.dx + a.dy - b.dx - b.dy)[0]?.cat
    }

    const tap = (event: MouseEvent) => {
      const cat = catAt(event)
      if (!cat) return
      reactions.set(cat, randomReaction(reactions.get(cat), still.matches))
      if (!still.matches) return
      // Nothing is animating, so show one frame and clear it again.
      draw(0)
      clearTimeout(settle)
      settle = window.setTimeout(() => draw(0), 2100)
    }

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = (event.clientX - box.left) / CAT
      pointer.near =
        event.clientY >= 0 && event.clientY < box.bottom + 40 && event.clientX > box.left && event.clientX < box.right
      if (event.pointerType === 'mouse') canvas.style.cursor = event.target === canvas && catAt(event) ? 'pointer' : ''
    }

    const draw = (time: number) => {
      const { ctx, width, height, dark } = prepare(canvas)
      const skyColumns = Math.ceil(width / CELL)
      const skyRows = Math.ceil(height / CELL)
      // An even row, so the roof edge lands on the finer cat grid too.
      const skyFloor = Math.floor((skyRows - 17) / 2) * 2
      const columns = Math.ceil(width / CAT)
      const floor = (skyFloor * CELL) / CAT
      const wide = width > 540

      const dot = (x: number, y: number, color: string) => {
        ctx.fillStyle = color
        ctx.fillRect(Math.round(x) * CAT, Math.round(y) * CAT, CAT, CAT)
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

      spots = []
      const overlays: (() => void)[] = []

      /** Draws a cat in its pose, and notes where it is for the next tap. */
      const perform = (
        cat: object,
        pose: Pose | null,
        { middle, width, height, head }: { middle: number; width: number; height: number; head: number },
        body: () => void
      ) => {
        spots.push({ cat, x: middle, y: floor - height / 2, width, height })
        if (!pose) return body()
        const lift = Math.round(pose.lift)
        const pivot = { x: middle * CAT, y: Math.round(floor - height / 2) * CAT }
        ctx.save()
        ctx.translate(pose.sway * CAT + pivot.x, pivot.y - lift * CAT)
        ctx.rotate((pose.turns * Math.PI) / 2)
        ctx.translate(-pivot.x, -pivot.y)
        body()
        ctx.restore()
        overlays.push(() => drawReaction(dot, pose, middle + head, floor - height - lift, columns))
      }

      const sit = (left: number, coat: Coat, phase: number, side: 1 | -1, pose: Pose | null) => {
        const top = floor - SITTING.length
        const swish = Math.sin(time * 1.6 + phase) * 3
        const root = left + (side > 0 ? 16 : 2)
        tail((t) => [root + side * (t * 9 - t * t * 2 + t * t * swish * 0.4), floor - 4 - t * t * (11 + swish)], coat)
        paint(SITTING, left, top, coat)

        if (pose?.kind === 'love' || pose?.kind === 'song') {
          // Eyes closed in a smile.
          for (const eye of [4, 14]) {
            for (let y = 8; y <= 10; y++) for (let x = 0; x < 2; x++) dot(left + eye + x, top + y, coat.fur)
            for (let x = -1; x <= 2; x++) dot(left + eye + x, top + (x < 0 || x > 1 ? 9 : 8), INK)
          }
          return
        }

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
      drawRooftop(canvas, ctx, { columns: skyColumns, rows: skyRows, floor: skyFloor, cell: CELL, dark, time })
      const snow = { width, floor: skyFloor * CELL, bottom: (skyRows - 3) * CELL, dark, time }
      drawSnow(ctx, { ...snow, near: false })

      const elapsed = Math.min(0.1, Math.max(0, time - last))
      last = time

      /** Strolls back and forth. A following cat heads for the pointer when it is near. */
      const walk = (cat: Walker, pose: Pose | null) => {
        const { coat } = cat
        const bodyWidth = WALKING[0].length
        const range = columns - bodyWidth
        const chasing = cat.follows && pointer.near
        const target = chasing ? pointer.x - bodyWidth / 2 : range * (cat.facing > 0 ? 0.97 : 0.03)
        let left = cat.x * range
        const gap = Math.min(range, Math.max(0, target)) - left
        const moving = time > 0 && !pose && Math.abs(gap) > 2
        if (moving) {
          cat.facing = Math.sign(gap)
          left += cat.facing * Math.min(Math.abs(gap), elapsed * (chasing ? 36 : cat.speed))
          cat.x = left / range
        } else if (!chasing && !pose && time > 0) {
          cat.facing *= -1
        }

        const flip = cat.facing < 0
        const middle = Math.round(left) + Math.round(bodyWidth / 2)
        perform(cat, pose, { middle, width: bodyWidth, height: WALKING.length + LEGS, head: flip ? -9 : 9 }, () => {
          const stride = moving ? time * (chasing ? 13 : 7) : 0
          const bob = moving && Math.sin(stride * 2) > 0.3 ? 1 : 0
          const top = floor - WALKING.length - LEGS + 1 - bob
          const at = (x: number) => Math.round(left) + (flip ? bodyWidth - 1 - x : x)
          const wag = Math.sin(time * 2.4 + cat.speed) * 2
          tail((t) => [at(3 - t * 5 + t * t * wag) - (flip ? 1 : 0), top + 9 - t * 13], coat)
          ;[3, 8, 15, 20].forEach((x, index) => {
            const phase = stride + (index % 2) * Math.PI + (index > 1 ? 0.8 : 0)
            const swing = Math.round(Math.sin(phase) * 1.6)
            const end = floor - (moving && Math.cos(phase) > 0.5 ? 1 : 0)
            const from = top + WALKING.length
            for (let y = from - 1; y < end; y++) {
              const lean = y > from + 1 ? swing : 0
              const fur = y === end - 2 ? coat.light : index % 2 ? coat.shade : coat.fur
              for (let dx = -1; dx <= 3; dx++) {
                dot(at(x + dx + lean), y, dx === -1 || dx === 3 || y === end - 1 ? INK : fur)
              }
            }
          })
          paint(WALKING, left, top, coat, flip)
        })
      }

      const sleep = (left: number, coat: Coat, phase: number, pose: Pose | null) => {
        const top = floor - SLEEPING.length
        paint(SLEEPING, left, top, coat)
        if (pose) {
          // Awake for a moment.
          for (const eye of [4, 9]) {
            for (let x = 0; x < 3; x++) dot(left + eye + x, top + 5, coat.fur)
            for (let y = 4; y <= 5; y++) dot(left + eye + 1, top + y, INK)
          }
          return
        }
        for (let index = 0; index < 2; index++) {
          const t = (time * 0.28 + index * 0.5 + phase) % 1
          if (t > 0.88) continue
          ZED.forEach((line, y) => {
            Array.from(line).forEach((mark, x) => {
              if (mark === 'z') dot(left + 12 + index * 2 + t * 5 + x, top - 5 - t * 11 + y, dark ? '#eaf6ff' : '#1d4f9a')
            })
          })
        }
      }

      const fits = (cat: { wide?: boolean }) => wide || !cat.wide
      SLEEPERS.filter(fits).forEach((cat, index) => {
        const left = Math.round(cat.x * columns)
        const pose = poseOf(reactions.get(cat), still.matches)
        perform(cat, pose, { middle: left + 12, width: 24, height: SLEEPING.length, head: -4 }, () =>
          sleep(left, cat.coat, index * 0.3, pose)
        )
      })
      walkers.filter(fits).forEach((cat) => walk(cat, poseOf(reactions.get(cat), still.matches)))
      SITTERS.filter(fits).forEach((cat, index) => {
        const left = Math.round(cat.x * columns)
        const pose = poseOf(reactions.get(cat), still.matches)
        perform(cat, pose, { middle: left + 10, width: 20, height: SITTING.length, head: 0 }, () =>
          sit(left, cat.coat, index * 1.3, cat.side, pose)
        )
      })
      overlays.forEach((show) => show())
      drawSnow(ctx, { ...snow, near: true })
    }

    window.addEventListener('pointermove', move, { passive: true })
    canvas.addEventListener('click', tap)
    const stop = animate(canvas, draw)
    return () => {
      window.removeEventListener('pointermove', move)
      canvas.removeEventListener('click', tap)
      clearTimeout(settle)
      stop()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className="block h-[159px] w-full touch-manipulation select-none [-webkit-tap-highlight-color:transparent] sm:h-[192px]"
      aria-hidden="true"
    />
  )
}
