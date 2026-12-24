/** Shared helpers for the two dithered canvases. */
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60,
  28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47,
  7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
]

export const threshold = (x: number, y: number) => (BAYER[(y & 7) * 8 + (x & 7)] + 0.5) / 64

export const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

export function noise(x: number, y: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const u = (x - xi) ** 2 * (3 - 2 * (x - xi))
  const v = (y - yi) ** 2 * (3 - 2 * (y - yi))
  const top = hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u
  const bottom = hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u
  return top * (1 - v) + bottom * v
}

export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * Calls draw at about 20 fps while the canvas is on screen, and redraws on
 * resize and theme change. Draws a single frame when reduced motion is on.
 */
export function animate(canvas: HTMLCanvasElement, draw: (seconds: number) => void) {
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  let last = 0
  let visible = false

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    if (now - last < 48) return
    last = now
    draw(now / 1000)
  }
  const update = () => {
    cancelAnimationFrame(frame)
    draw(still.matches ? 0 : performance.now() / 1000)
    if (visible && !still.matches) frame = requestAnimationFrame(tick)
  }

  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })
  const onResize = new ResizeObserver(update)
  const onTheme = new MutationObserver(update)
  onScreen.observe(canvas)
  onResize.observe(canvas)
  onTheme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  still.addEventListener('change', update)

  return () => {
    cancelAnimationFrame(frame)
    onScreen.disconnect()
    onResize.disconnect()
    onTheme.disconnect()
    still.removeEventListener('change', update)
  }
}

/** Matches the canvas to its CSS size and returns a context scaled to CSS pixels. */
export function prepare(canvas: HTMLCanvasElement) {
  const scale = Math.min(2, window.devicePixelRatio || 1)
  const { clientWidth: width, clientHeight: height } = canvas
  if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
  }
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, width, height)
  return { ctx, width, height, dark: document.documentElement.dataset.theme !== 'light' }
}
