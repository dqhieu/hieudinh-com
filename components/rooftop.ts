import { hash, smooth, threshold } from './dither'

const NIGHT = {
  sky: '#1f4f94',
  far: '#132748',
  near: '#0c172b',
  edge: '#24477c',
  window: '#24406e',
  lit: '#f2c46d',
  coping: '#5b8fd6',
  brick: '#24477c',
  mortar: '#132748',
  disc: '#f7ecc6',
  crater: '#dccb96',
}
const DAY: typeof NIGHT = {
  sky: '#5aa2f2',
  far: '#d3e6fb',
  near: '#b5d3f5',
  edge: '#8fbcee',
  window: '#e6f2ff',
  lit: '#ffffff',
  coping: '#2f6fc0',
  brick: '#6ba6e8',
  mortar: '#a9cdf5',
  disc: '#ffd76a',
  crater: '#ffd76a',
}

const cache = new WeakMap<HTMLCanvasElement, { key: string; image: HTMLCanvasElement }>()

/** The city behind the cats, one pixel per cell. It only changes with the size and the theme. */
function paintScene(columns: number, rows: number, floor: number, dark: boolean) {
  const image = document.createElement('canvas')
  image.width = columns
  image.height = rows
  const ctx = image.getContext('2d')!
  const colors = dark ? NIGHT : DAY
  const box = (x: number, y: number, width: number, height: number, color: string) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, width, height)
  }

  for (let y = 0; y < floor; y++) {
    const density = 0.62 - 0.36 * smooth(0, 1, y / floor)
    for (let x = 0; x < columns; x++) if (density > threshold(x, y)) box(x, y, 1, 1, colors.sky)
  }

  // A moon by night and a sun by day.
  const disc = { x: Math.round(columns * 0.16), y: Math.round(floor * 0.27) }
  for (let y = -5; y <= 5; y++) {
    for (let x = -5; x <= 5; x++) if (x * x + y * y < 28) box(disc.x + x, disc.y + y, 1, 1, colors.disc)
  }
  box(disc.x - 2, disc.y - 2, 2, 2, colors.crater)
  box(disc.x + 1, disc.y + 1, 2, 1, colors.crater)
  box(disc.x - 1, disc.y + 3, 1, 1, colors.crater)

  // Two rows of buildings, the nearer one lower and with windows.
  const skyline = (seed: number, low: number, high: number, color: string, windows: boolean) => {
    let x = -Math.floor(hash(seed, 1) * 6)
    for (let index = 0; x < columns; index++) {
      const width = 10 + Math.floor(hash(index, seed) * 9)
      const height = Math.round(floor * (low + (high - low) * hash(index, seed + 7)))
      const top = floor - height
      box(x, top, width, height, color)
      if (windows) {
        box(x, top, width, 1, colors.edge)
        const roof = hash(index, seed + 3)
        if (roof > 0.72) {
          box(x + 3, top - 5, 1, 5, colors.edge)
          box(x + 1, top - 5, 5, 1, colors.edge)
          box(x + 2, top - 3, 3, 1, colors.edge)
        } else if (roof < 0.3) {
          box(x + width - 6, top - 3, 4, 3, color)
          box(x + width - 6, top - 3, 4, 1, colors.edge)
        }
        for (let y = top + 3; y < floor - 2; y += 4) {
          for (let column = x + 2; column < x + width - 2; column += 3) {
            const light = hash(column, y + seed)
            if (light > 0.4) box(column, y, 1, 2, light > 0.9 ? colors.lit : colors.window)
          }
        }
      }
      x += width + (hash(index, seed + 5) > 0.7 ? 2 : 0)
    }
  }
  skyline(11, 0.36, 0.6, colors.far, false)
  skyline(4, 0.2, 0.46, colors.near, true)

  const bricks = (left: number, top: number, width: number, height: number, fade: boolean) => {
    for (let y = 0; y < height; y++) {
      for (let x = left; x < left + width; x++) {
        if (fade && 1 - y / height < threshold(x, top + y)) continue
        const joint = y % 3 === 2 || (x + (Math.floor(y / 3) % 2) * 3) % 6 === 0
        box(x, top + y, 1, 1, joint ? colors.mortar : colors.brick)
      }
    }
  }

  // A chimney in the gap between the cats, then the roof edge they walk on.
  const chimney = Math.round(columns * (columns > 180 ? 0.515 : 0.86))
  bricks(chimney, floor - 11, 9, 11, false)
  box(chimney - 1, floor - 13, 11, 2, colors.coping)
  box(0, floor, columns, 1, colors.coping)
  bricks(0, floor + 1, columns, rows - floor - 1, true)

  return image
}

/** Draws the rooftop, then a few stars that twinkle at night. */
export function drawRooftop(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  { columns, rows, floor, cell, dark, time }: { columns: number; rows: number; floor: number; cell: number; dark: boolean; time: number }
) {
  const key = [columns, rows, floor, dark].join()
  let scene = cache.get(canvas)
  if (scene?.key !== key) {
    scene = { key, image: paintScene(columns, rows, floor, dark) }
    cache.set(canvas, scene)
  }
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(scene.image, 0, 0, columns * cell, rows * cell)

  if (!dark) return
  ctx.fillStyle = '#dcebff'
  for (let index = 0; index < columns / 16; index++) {
    if (Math.sin(time * 1.3 + index * 2.1) < -0.6) continue
    const x = Math.floor(hash(index, 21) * columns)
    const y = 2 + Math.floor(hash(index, 22) * floor * 0.34)
    if (Math.abs(x - columns * 0.16) > 8) ctx.fillRect(x * cell, y * cell, cell, cell)
  }
}
