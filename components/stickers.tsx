import type { ReactNode } from 'react'

/**
 * Die-cut project stickers. Each drawing is rendered twice: once as a thick
 * white outline and once in color on top, so any shape gets a sticker edge.
 */
function Sticker({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" className="sticker h-12 w-12 shrink-0" aria-hidden="true">
      <defs>
        <g id={`sticker-${id}`}>{children}</g>
        <filter id={`edge-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="edge" />
          <feFlood floodColor="#fff" />
          <feComposite in2="edge" operator="in" result="outline" />
          <feMerge>
            <feMergeNode in="outline" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <use href={`#sticker-${id}`} filter={`url(#edge-${id})`} />
    </svg>
  )
}

const line = {
  fill: 'none',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export const STICKERS = {
  grokbots: (
    <Sticker id="grokbots">
      <path d="M32 18V11" stroke="#4a3f8f" {...line} />
      <circle cx="32" cy="10" r="3.5" fill="#ffc94d" />
      <rect x="10" y="26" width="44" height="16" rx="6" fill="#6f5fd0" />
      <rect x="14" y="17" width="36" height="35" rx="11" fill="#9b8cf2" />
      <rect x="19" y="24" width="26" height="15" rx="7.5" fill="#251f4d" />
      <circle cx="26.5" cy="31.5" r="2.8" fill="#8ff0d0" />
      <circle cx="37.5" cy="31.5" r="2.8" fill="#8ff0d0" />
      <path d="M27 45.5h10" stroke="#4a3f8f" {...line} />
    </Sticker>
  ),
  compresto: (
    <Sticker id="compresto">
      <rect x="12" y="25" width="40" height="14" rx="4" fill="#ff8a4c" />
      <path d="M20 25v14M44 25v14" stroke="#c9531a" strokeWidth="3" />
      <path d="M32 9v10m-5-5 5 5 5-5" stroke="#3b82f6" {...line} />
      <path d="M32 55V45m-5 5 5-5 5 5" stroke="#3b82f6" {...line} />
    </Sticker>
  ),
  steps: (
    <Sticker id="steps">
      <path
        d="M10 41c0-8 1-15 3-20 5 5 10 4 13-1 4 9 11 14 21 16 6 1 8 4 8 9H10z"
        fill="#34c77b"
      />
      <path d="M10 43h45v4a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#f4f1e8" />
      <path d="M10 44.5h45" stroke="#14804a" strokeWidth="3" />
      <path d="m27 31 5-4m0 8 5-4" stroke="#0d5a33" {...line} />
    </Sticker>
  ),
  silica: (
    <Sticker id="silica">
      <rect x="10" y="13" width="44" height="38" rx="8" fill="#7fd3f7" />
      <path d="M10 23v-2a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v2z" fill="#d7f3ff" />
      <path d="M44 13h2a8 8 0 0 1 8 8v4L28 51h-9z" fill="#fff" opacity=".35" />
      <path d="m24 31-6 6 6 6M40 31l6 6-6 6M34.5 29l-5 16" stroke="#0c4a6e" {...line} />
    </Sticker>
  ),
  expensebuddy: (
    <Sticker id="expensebuddy">
      <path d="M15 10h34v44l-5.7-4-5.6 4-5.7-4-5.7 4-5.6-4-5.7 4z" fill="#ffe08a" />
      <circle cx="32" cy="24" r="7.5" fill="#f2a71b" />
      <path d="M32 20.500v7" stroke="#7a4b00" {...line} />
      <path d="M23 37h18M23 43h11" stroke="#b67a10" {...line} />
    </Sticker>
  ),
  xnapper: (
    <Sticker id="xnapper">
      <rect x="9" y="12" width="46" height="40" rx="9" fill="#f472a6" />
      <rect x="17" y="21" width="30" height="22" rx="4" fill="#fff5fa" />
      <path d="m18 41 8-9 6 6 5-5 9 8a4 4 0 0 1-3 2H21a4 4 0 0 1-3-2z" fill="#b83271" />
      <circle cx="39" cy="27.5" r="2.8" fill="#ffc94d" />
    </Sticker>
  ),
}
