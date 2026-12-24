/** What a cat does when someone taps it. Times are in seconds and sizes in cat pixels. */
const SECONDS = { love: 1.9, jump: 1.1, flip: 0.9, talk: 1.6, fish: 2, song: 2.2 }
type Kind = keyof typeof SECONDS
const KINDS = Object.keys(SECONDS) as Kind[]
/** The ones that still make sense as a single frame. */
const CALM: Kind[] = ['love', 'talk', 'fish']

export type Reaction = { kind: Kind; word: string; start: number }
export type Pose = { kind: Kind; word: string; age: number; lift: number; sway: number; turns: number }

const WORDS = ['MEOW', 'PURR', 'HI!']
const LETTERS: Record<string, string[]> = {
  E: ['###', '#..', '##.', '#..', '###'],
  H: ['#.#', '#.#', '###', '#.#', '#.#'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'],
  O: ['###', '#.#', '#.#', '#.#', '###'],
  P: ['###', '#.#', '###', '#..', '#..'],
  R: ['##.', '#.#', '##.', '#.#', '#.#'],
  U: ['#.#', '#.#', '#.#', '#.#', '###'],
  W: ['#...#', '#...#', '#.#.#', '##.##', '#...#'],
  '!': ['#', '#', '#', '.', '#'],
}
const HEART = ['.#.#.', '#####', '#####', '.###.', '..#..']
const NOTE = ['..##', '..#.', '..#.', '###.', '###.']
const ALERT = ['##', '##', '##', '##', '..', '##']
const FISH = ['...###...#', '.######.##', '##.#######', '.######.##', '...###...#']

const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)]

/** A random reaction that differs from the cat's previous one. */
export function randomReaction(previous: Reaction | undefined, calm: boolean): Reaction {
  const kinds = (calm ? CALM : KINDS).filter((kind) => kind !== previous?.kind)
  return { kind: pick(kinds), word: pick(WORDS), start: performance.now() / 1000 }
}

/** How the cat holds itself right now, or null once the reaction is over. */
export function poseOf(reaction: Reaction | undefined, calm: boolean): Pose | null {
  if (!reaction) return null
  const { kind, word, start } = reaction
  const seconds = performance.now() / 1000 - start
  if (seconds > SECONDS[kind]) return null
  const age = calm ? 0.5 : Math.max(0, seconds)
  const progress = age / SECONDS[kind]
  const pose: Pose = { kind, word, age, lift: 0, sway: 0, turns: 0 }
  if (calm) return pose
  if (kind === 'jump') pose.lift = Math.abs(Math.sin(progress * Math.PI * 2)) * (progress < 0.5 ? 11 : 6)
  if (kind === 'flip') {
    pose.lift = Math.sin(progress * Math.PI) * 20
    pose.turns = Math.round(progress * 4) % 4
  }
  if (kind === 'love') pose.lift = Math.abs(Math.sin(age * 7)) * 1.4
  if (kind === 'song') pose.sway = Math.sin(age * 9) > 0 ? 1 : -1
  return pose
}

type Dot = (x: number, y: number, color: string) => void
const INK = '#0b1730'

function sprite(dot: Dot, map: string[], left: number, top: number, color: string, outline = true) {
  const each = (visit: (x: number, y: number) => void) =>
    map.forEach((line, y) => Array.from(line).forEach((mark, x) => mark === '#' && visit(left + x, top + y)))
  if (outline) {
    each((x, y) => {
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) dot(x + dx, y + dy, INK)
    })
  }
  each((x, y) => dot(x, y, color))
}

/** Hearts, notes and speech bubbles above the cat's head. */
export function drawReaction(dot: Dot, pose: Pose, headX: number, headY: number, columns: number) {
  const { kind, age, word } = pose
  const x = Math.round(headX)
  const y = Math.round(headY)

  if (kind === 'love' || kind === 'song') {
    const [map, color] = kind === 'love' ? [HEART, '#ff6f91'] : [NOTE, '#ffd25e']
    for (let index = 0; index < 3; index++) {
      const t = (age - index * 0.32) / 1.15
      if (t < 0 || t > 1) continue
      const drift = Math.sin(t * 5 + index * 2) * 2
      sprite(dot, map, Math.round(x - 3 + (index - 1) * 8 + drift), Math.round(y - 7 - t * 15), color)
    }
    return
  }
  if (kind === 'jump') return sprite(dot, ALERT, x - 1, y - 9, '#ffd25e')
  if (kind === 'flip') return

  const icon =
    kind === 'fish'
      ? FISH
      : [0, 1, 2, 3, 4].map((row) => Array.from(word, (letter) => LETTERS[letter][row]).join('.'))
  const width = icon[0].length + 6
  const height = icon.length + 4
  const pop = age < 0.07 ? 2 : 0
  const top = y - height - 4 + pop
  // Keep the bubble inside the frame and clear of the theme toggle.
  const edge = top < 30 ? columns - 33 : columns - 1
  const left = Math.max(1, Math.min(edge - width, x - Math.round(width / 2)))
  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const sideX = column === 0 || column === width - 1
      const sideY = row === 0 || row === height - 1
      if (sideX && sideY) continue
      dot(left + column, top + row, sideX || sideY ? INK : '#ffffff')
    }
  }
  const point = Math.max(left + 3, Math.min(left + width - 6, x - 1))
  for (let row = 0; row < 3; row++) {
    for (let column = 0; column <= 3 - row; column++) {
      dot(point + column, top + height - 1 + row, column === 0 || column === 3 - row ? INK : '#ffffff')
    }
  }
  sprite(dot, icon, left + 3, top + 2, kind === 'fish' ? '#4a93e8' : INK, false)
}
