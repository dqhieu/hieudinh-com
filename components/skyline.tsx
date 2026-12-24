/** Deterministic window pattern, so server and client draw the same lights. */
const isLit = (x: number, y: number) => (x * 7 + y * 13 + x * y) % 5 < 2

function Tower({ x, top, width, layer = 'mid' }: { x: number; top: number; width: number; layer?: 'far' | 'mid' }) {
  const columns = Math.floor((width - 6) / 9)
  const rows = Math.floor((236 - top) / 13)
  const inset = (width - columns * 9 + 4) / 2
  return (
    <g>
      <rect x={x} y={top} width={width} height={244 - top} rx="3" className={`sky-${layer}`} />
      {layer === 'mid' &&
        Array.from({ length: columns * rows }, (_, index) => {
          const column = index % columns
          const row = Math.floor(index / columns)
          return isLit(column + x, row) ? (
            <rect
              key={index}
              x={x + inset + column * 9}
              y={top + 9 + row * 13}
              width="5"
              height="6"
              rx="1"
              className="sky-window"
            />
          ) : null
        })}
    </g>
  )
}

function Supertree({ x, top, size }: { x: number; top: number; size: number }) {
  return (
    <g className="sky-tree" fill="none" strokeLinecap="round">
      <path d={`M${x} 244V${top + size * 0.5}`} strokeWidth={size * 0.16} />
      {[-1, -0.66, -0.33, 0, 0.33, 0.66, 1].map((side) => (
        <path
          key={side}
          d={`M${x} ${top + size * 0.95}Q${x + side * size * 0.12} ${top + size * 0.35} ${x + side * size * 0.62} ${top + Math.abs(side) * size * 0.06}`}
          strokeWidth="2.5"
        />
      ))}
      <path d={`M${x - size * 0.62} ${top + size * 0.06}Q${x} ${top - size * 0.08} ${x + size * 0.62} ${top + size * 0.06}`} strokeWidth="3" />
    </g>
  )
}

const WHEEL = { x: 842, y: 158, r: 66 }

function Wheel() {
  const spokes = Array.from({ length: 12 }, (_, index) => index * 30)
  return (
    <g>
      <path d={`M${WHEEL.x} ${WHEEL.y}l-26 88M${WHEEL.x} ${WHEEL.y}l26 88`} className="sky-line" strokeWidth="5" />
      <g className="wheel" style={{ transformOrigin: `${WHEEL.x}px ${WHEEL.y}px` }}>
        <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r} fill="none" className="sky-line" strokeWidth="4" />
        {spokes.map((angle) => (
          <g key={angle} transform={`rotate(${angle} ${WHEEL.x} ${WHEEL.y})`}>
            <path d={`M${WHEEL.x} ${WHEEL.y}v-${WHEEL.r}`} className="sky-line" strokeWidth="1" />
            <rect x={WHEEL.x - 4} y={WHEEL.y - WHEEL.r - 5} width="8" height="9" rx="3" className="sky-cabin" />
          </g>
        ))}
      </g>
      <circle cx={WHEEL.x} cy={WHEEL.y} r="6" className="sky-mid" />
    </g>
  )
}

function Sky({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="var(--sky-top)" />
        <stop offset="1" stopColor="var(--sky-low)" />
      </linearGradient>
    </defs>
  )
}

const STARS = [
  [352, 40], [410, 74], [468, 30], [560, 52], [640, 26], [716, 66], [760, 34], [905, 58],
  [964, 28], [1040, 70], [1110, 36], [60, 44], [140, 78], [226, 32], [286, 66],
]

/** Marina Bay, seen across the water. Its sky follows the hour in Singapore. */
export function Skyline() {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" className="scene" role="img" aria-label="Drawing of the Marina Bay skyline in Singapore">
      <Sky id="sky-hero" />
      <rect width="1200" height="300" fill="url(#sky-hero)" />
      <g className="sky-stars">
        {STARS.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="1.5" />
        ))}
      </g>
      <circle cx="690" cy="0" r="24" className="sky-orb" />
      <g className="cloud" fill="var(--sky-cloud)">
        <path d="M352 82a14 14 0 0 1 3-27 21 21 0 0 1 40-4 16 16 0 0 1 24 13 9 9 0 0 1-2 18z" />
        <path d="M948 74a11 11 0 0 1 2-21 17 17 0 0 1 32-3 13 13 0 0 1 19 10 7 7 0 0 1-1 14z" />
      </g>

      {[
        [0, 158, 60], [96, 130, 52], [176, 170, 70], [262, 176, 44], [420, 178, 60], [716, 172, 56],
        [900, 168, 56], [988, 138, 50], [1070, 156, 60], [1150, 128, 50],
      ].map(([x, top, width]) => (
        <Tower key={x} x={x} top={top} width={width} layer="far" />
      ))}

      <Tower x={18} top={116} width={44} />
      <Tower x={70} top={74} width={40} />
      <Tower x={118} top={98} width={50} />
      <Tower x={176} top={132} width={40} />
      <Tower x={952} top={120} width={42} />
      <Tower x={1002} top={84} width={44} />
      <Tower x={1054} top={104} width={38} />
      <Tower x={1100} top={66} width={42} />
      <Tower x={1150} top={112} width={46} />

      <Supertree x={286} top={150} size={58} />
      <Supertree x={352} top={116} size={78} />
      <Supertree x={418} top={160} size={52} />

      {/* Marina Bay Sands: three towers under one long deck. */}
      {[478, 554, 630].map((x) => (
        <g key={x}>
          <path d={`M${x + 8} 104h36l10 140H${x - 4}z`} className="sky-near" />
          <path d={`M${x + 26} 112l2 132`} className="sky-seam" />
          {Array.from({ length: 24 }, (_, index) => {
            const row = Math.floor(index / 3)
            const column = index % 3
            return isLit(column + x, row) ? (
              <rect key={index} x={x + 12 + column * 11} y={118 + row * 14} width="6" height="5" rx="1" className="sky-window" />
            ) : null
          })}
        </g>
      ))}
      <path d="M456 92c70 5 190 5 272-6 6 0 7 4 2 7-16 9-40 13-66 13H484c-14 0-24-4-30-10-2-2 0-4 2-4z" className="sky-near" />

      {/* ArtScience Museum: an open lotus on the waterfront. */}
      <g className="sky-petal">
        <path d="M742 244c-18-6-30-20-34-38 16 4 28 16 34 38z" />
        <path d="M742 244c-12-14-16-32-12-50 12 12 16 30 12 50z" />
        <path d="M742 244c-3-20 1-40 12-54 8 18 4 38-12 54z" />
        <path d="M742 244c4-20 18-34 36-38-4 18-16 32-36 38z" />
      </g>
      <Wheel />

      <rect y="240" width="1200" height="60" fill="var(--sky-water)" />
      <g className="ripples" stroke="var(--sky-ripple)" strokeWidth="2.5" strokeLinecap="round">
        <path d="M90 258h60M330 254h44M500 262h110M690 256h50M800 266h90M1010 256h70M210 276h90M420 284h70M640 280h120M930 284h60M1090 276h60" />
      </g>
    </svg>
  )
}

/** Open water with a bumboat, used to close the page. */
export function Harbour() {
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" className="scene" aria-hidden="true">
      <Sky id="sky-harbour" />
      <rect width="1200" height="200" fill="url(#sky-harbour)" />
      <path d="M0 116c90-22 170-20 250-6s150-14 240-12 150 22 250 10 170-22 260-10 140 8 200 0v40H0z" className="sky-far" />
      <rect y="122" width="1200" height="78" fill="var(--sky-water)" />
      <path className="wave" d="M-120 146q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V200H-120z" fill="var(--sky-ripple)" opacity=".35" />
      <g className="boat">
        <path d="M540 128h120l-14 26a8 8 0 0 1-7 4h-78a8 8 0 0 1-7-4z" fill="#d6483b" />
        <path d="M536 124h128v8H536z" fill="#f4c24b" />
        <path d="M562 98h70l6 26h-82z" fill="#f6efe0" />
        <path d="M556 92h84a4 4 0 0 1 0 8h-84a4 4 0 0 1 0-8z" fill="#2f7d57" />
        <path d="M570 106h12v10h-12zM590 106h12v10h-12zM610 106h12v10h-12z" className="sky-window" />
        <circle cx="649" cy="139" r="4" fill="#fff" />
        <circle cx="650" cy="139" r="2" fill="#1c1c1c" />
      </g>
      <path className="wave wave-front" d="M-120 162q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V200H-120z" fill="var(--sky-water)" />
    </svg>
  )
}
