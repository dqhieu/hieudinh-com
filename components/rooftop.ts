import { SNOW } from '../app/content'
import { hash, noise, smooth, threshold } from './dither'

const NIGHT = {
  sky: '#1f4f94',
  far: '#132748',
  near: '#0c172b',
  edge: '#24477c',
  window: '#24406e',
  lit: '#f2c46d',
  disc: '#f7ecc6',
  crater: '#dccb96',
  tiles: ['#a54f38', '#b55c41', '#964531'],
  tileEdge: '#5e2a25',
  tileLight: '#cf7a58',
  brick: '#8d5145',
  mortar: '#5b332f',
  stone: '#c3cbdb',
  gutter: '#7f8ba3',
  frame: '#2b2230',
  glass: '#f2c46d',
  smoke: '#8fa6cc',
  snow: '#e9f1fc',
  snowShade: '#a9bfe0',
}
const DAY: typeof NIGHT = {
  sky: '#5aa2f2',
  far: '#d3e6fb',
  near: '#b5d3f5',
  edge: '#8fbcee',
  window: '#e6f2ff',
  lit: '#ffffff',
  disc: '#ffd76a',
  crater: '#ffd76a',
  tiles: ['#e07d55', '#ea8f66', '#d57049'],
  tileEdge: '#a84a2f',
  tileLight: '#f8b18b',
  brick: '#b9695a',
  mortar: '#e3b3a4',
  stone: '#f4f1ea',
  gutter: '#8794ab',
  frame: '#6d3527',
  glass: '#d9eeff',
  smoke: '#ffffff',
  snow: '#ffffff',
  snowShade: '#bcd6f3',
}

/** One roof tile: d dark edge, l light edge, b base. Every other course shifts by half a tile. */
const TILE = ['dlbbbb', 'dlbbbb', 'bdbbbd', 'bbdddb']

const cache = new WeakMap<HTMLCanvasElement, { key: string; image: HTMLCanvasElement }>()

const chimneyAt = (columns: number) => Math.round(columns * (columns > 180 ? 0.515 : 0.74))

/** The rooftop and the city behind the cats, one pixel per cell. It only changes with the size and the theme. */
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

  // White flakes need a sky that is not white itself.
  if (SNOW && !dark) box(0, 0, columns, floor, '#a3cdf8')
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
        if (SNOW) box(x, top - 1, width, 1, colors.snowShade)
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
  skyline(11, 0.3, 0.52, colors.far, false)
  skyline(4, 0.12, 0.36, colors.near, true)

  // The chimney stands in a gap between the cats.
  const chimney = chimneyAt(columns)
  for (let y = 0; y < 12; y++) {
    for (let x = 0; x < 9; x++) {
      const joint = y % 3 === 2 || (x + (Math.floor(y / 3) % 2) * 3) % 6 === 0
      box(chimney + x, floor - 12 + y, 1, 1, joint ? colors.mortar : colors.brick)
    }
  }
  box(chimney - 1, floor - 14, 11, 2, colors.stone)

  // Rows of tiles slope down from the ridge to the eave, darker toward the bottom.
  const eave = rows - 3
  for (let y = floor; y < eave; y++) {
    const course = Math.floor((y - floor) / TILE.length)
    for (let x = 0; x < columns; x++) {
      const across = x + (course % 2) * 3
      const mark = TILE[(y - floor) % TILE.length][across % 6]
      const tone = Math.floor(hash(Math.floor(across / 6), course + 31) * colors.tiles.length)
      box(x, y, 1, 1, mark === 'd' ? colors.tileEdge : mark === 'l' ? colors.tileLight : colors.tiles[tone])
    }
  }

  // Skylights set into the slope.
  for (const at of columns > 180 ? [0.3, 0.76] : [0.55]) {
    const left = Math.round(columns * at)
    box(left, floor + 4, 15, 8, colors.frame)
    box(left + 1, floor + 5, 6, 6, colors.glass)
    box(left + 8, floor + 5, 6, 6, colors.glass)
  }

  // Rounded caps along the ridge, where the cats walk, and a gutter under the eave.
  box(0, floor, columns, 1, colors.tileLight)
  box(0, floor + 1, columns, 1, colors.tiles[1])
  box(0, floor + 2, columns, 1, colors.tileEdge)
  for (let x = 3; x < columns; x += 9) box(x, floor, 1, 2, colors.tileEdge)
  box(0, eave, columns, 1, colors.stone)
  box(0, eave + 1, columns, 1, colors.gutter)

  if (SNOW) {
    // Snow lies along the ridge and hangs down unevenly, so the tiles still show.
    for (let x = 0; x < columns; x++) {
      const depth = 2 + Math.round(noise(x / 5, 3) * 3.4 - 0.6)
      box(x, floor, 1, depth, colors.snow)
      box(x, floor + depth, 1, 1, colors.snowShade)
      // Small drifts caught at the gutter.
      const drift = Math.round((noise(x / 7, 9) - 0.45) * 5)
      if (drift > 0) box(x, eave - drift, 1, drift, colors.snow)
      box(x, eave, 1, 1, colors.snow)
    }
    box(chimney - 1, floor - 15, 11, 2, colors.snow)
    box(chimney, floor - 16, 8, 1, colors.snow)
    box(chimney - 1, floor - 13, 2, 1, colors.snow)
    box(chimney + 6, floor - 13, 3, 1, colors.snow)
  }

  return image
}

/** Draws the rooftop, chimney smoke, and stars that twinkle at night. */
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

  ctx.fillStyle = (dark ? NIGHT : DAY).smoke
  for (let index = 0; index < 4; index++) {
    const t = (time * 0.09 + index / 4) % 1
    const centerX = Math.round(chimneyAt(columns) + 4 + t * 7 + Math.sin(t * 7 + index) * 1.5)
    const centerY = Math.round(floor - 16 - t * 15)
    const radius = 1.5 + t * 2.5
    for (let y = -4; y <= 4; y++) {
      for (let x = -4; x <= 4; x++) {
        if (x * x + y * y > radius * radius || 0.8 * (1 - t) < threshold(centerX + x, centerY + y)) continue
        ctx.fillRect((centerX + x) * cell, (centerY + y) * cell, cell, cell)
      }
    }
  }

  if (!dark) return
  ctx.fillStyle = '#dcebff'
  for (let index = 0; index < columns / 16; index++) {
    if (Math.sin(time * 1.3 + index * 2.1) < -0.6) continue
    const x = Math.floor(hash(index, 21) * columns)
    const y = 2 + Math.floor(hash(index, 22) * floor * 0.34)
    if (Math.abs(x - columns * 0.16) > 8) ctx.fillRect(x * cell, y * cell, cell, cell)
  }
}

/** Falling snow. The far layer goes behind the cats, the near one in front of them. */
export function drawSnow(
  ctx: CanvasRenderingContext2D,
  { width, floor, bottom, dark, time, near }: { width: number; floor: number; bottom: number; dark: boolean; time: number; near: boolean }
) {
  if (!SNOW) return
  const seed = near ? 50 : 40
  const size = near ? 3 : 2
  const depth = near ? bottom : floor
  ctx.fillStyle = (dark ? NIGHT : DAY).snow
  for (let index = 0; index < width / (near ? 15 : 9); index++) {
    const speed = (near ? 17 : 10) + hash(index, seed) * 7
    const y = (hash(index, seed + 1) * depth + time * speed) % depth
    const drift = Math.sin(time * 0.7 + index * 1.9) * 5 + y * 0.12
    const x = (hash(index, seed + 2) * width + drift + width) % width
    ctx.fillRect(Math.round(x / size) * size, Math.round(y / size) * size, size, size)
  }
}
