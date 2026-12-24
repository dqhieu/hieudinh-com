import type { ReactNode } from 'react'

function Sticker({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="4 4 56 56" className="block h-full w-full" aria-hidden="true">
      {children}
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
    <Sticker>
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
    <Sticker>
      <rect x="12" y="25" width="40" height="14" rx="4" fill="#ff8a4c" />
      <path d="M20 25v14M44 25v14" stroke="#c9531a" strokeWidth="3" />
      <path d="M32 9v10m-5-5 5 5 5-5" stroke="#3b82f6" {...line} />
      <path d="M32 55V45m-5 5 5-5 5 5" stroke="#3b82f6" {...line} />
    </Sticker>
  ),
  steps: (
    <Sticker>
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
    <Sticker>
      <rect x="10" y="13" width="44" height="38" rx="8" fill="#7fd3f7" />
      <path d="M10 23v-2a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v2z" fill="#d7f3ff" />
      <path d="M44 13h2a8 8 0 0 1 8 8v4L28 51h-9z" fill="#fff" opacity=".35" />
      <path d="m24 31-6 6 6 6M40 31l6 6-6 6M34.5 29l-5 16" stroke="#0c4a6e" {...line} />
    </Sticker>
  ),
  expensebuddy: (
    <Sticker>
      <path d="M15 10h34v44l-5.7-4-5.6 4-5.7-4-5.7 4-5.6-4-5.7 4z" fill="#ffe08a" />
      <circle cx="32" cy="24" r="7.5" fill="#f2a71b" />
      <path d="M32 20.500v7" stroke="#7a4b00" {...line} />
      <path d="M23 37h18M23 43h11" stroke="#b67a10" {...line} />
    </Sticker>
  ),
  xnapper: (
    <Sticker>
      <rect x="9" y="12" width="46" height="40" rx="9" fill="#f472a6" />
      <rect x="17" y="21" width="30" height="22" rx="4" fill="#fff5fa" />
      <path d="m18 41 8-9 6 6 5-5 9 8a4 4 0 0 1-3 2H21a4 4 0 0 1-3-2z" fill="#b83271" />
      <circle cx="39" cy="27.5" r="2.8" fill="#ffc94d" />
    </Sticker>
  ),
  folder: (
    <Sticker>
      <path d="M9 21a5 5 0 0 1 5-5h11l5 5h19a5 5 0 0 1 5 5v24H9z" fill="#d98a2b" />
      <path d="M17 13h27a3 3 0 0 1 3 3v22H17z" fill="#fdf3d8" />
      <path d="M23 20h15M23 26h9" stroke="#4867b0" {...line} />
      <path d="M8 32a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4l-3 18a5 5 0 0 1-5 4H16a5 5 0 0 1-5-4z" fill="#f7b84b" />
      <path d="M13 33h38" stroke="#ffd98a" {...line} />
    </Sticker>
  ),
  peace: (
    <Sticker>
      <g stroke="#1d3b1a" strokeWidth="2.5" strokeLinejoin="round" fill="#c6f04d">
        <path d="M24 32 17 13a4.3 4.3 0 0 1 8-3l7 17 3-18a4.3 4.3 0 0 1 8.5 1.500L41 32z" />
        <path d="M19 33c3-4 9-4 12-2l12 1c5 2 6 7 4 12-2 7-7 12-15 12-8 0-13-5-14-12-1-4-1-8 1-11z" />
        <path d="M46 35c-5-3-12-3-14 0-1 3 2 5 6 5M31 45c3-1 5 0 6 2" fill="none" />
      </g>
    </Sticker>
  ),
  globe: (
    <Sticker>
      <circle cx="32" cy="32" r="24" fill="#5bb8f5" />
      <path d="M14 17c6-7 13-9 20-9 2 5-3 6-4 10s-6 3-7 8-6 5-9 3-5-5 0-12zM38 27c5-4 12-3 16-1 3 9-1 17-6 22-5 0-4-6-7-9s-7-7-3-12zM19 39c5-1 9 2 9 6s-2 7-4 9c-6-3-10-8-12-13 2-2 4-2 7-2z" fill="#6cc65a" />
      <path d="M13 22c3-5 7-9 12-11" stroke="#fff" opacity=".6" {...line} />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#1c4a77" strokeWidth="2.5" />
    </Sticker>
  ),
  computer: (
    <Sticker>
      <path d="M14 46h36l5 9H9z" fill="#b99a6b" />
      <rect x="9" y="8" width="46" height="38" rx="6" fill="#ecd9b0" />
      <rect x="15" y="14" width="34" height="23" rx="4" fill="#1f5c55" />
      <path d="m21 21 5 4-5 4M30 30h8" stroke="#8ff0c8" {...line} />
      <path d="M43 41.500h6" stroke="#b99a6b" {...line} />
      <path d="M17 51h30" stroke="#8f7449" {...line} />
    </Sticker>
  ),
  branches: (
    <Sticker>
      <path d="M19 20v24M19 38c0-9 26-2 26-16" stroke="#4aa877" {...line} strokeWidth={5} />
      <circle cx="19" cy="15" r="7" fill="#7ee0a9" />
      <circle cx="19" cy="49" r="7" fill="#7ee0a9" />
      <circle cx="45" cy="17" r="7" fill="#ffc94d" />
    </Sticker>
  ),
  chat: (
    <Sticker>
      <path d="M15 10h34a7 7 0 0 1 7 7v20a7 7 0 0 1-7 7H33L20 55V44h-5a7 7 0 0 1-7-7V17a7 7 0 0 1 7-7z" fill="#ff9ebf" />
      <path d="M14 15h32" stroke="#ffd3e2" {...line} />
      <path d="M22 25v3M42 25v3M24 33c4 5 12 5 16 0" stroke="#8c2150" {...line} strokeWidth={4} />
    </Sticker>
  ),
  mug: (
    <Sticker>
      <path d="M44 27h5a7 7 0 0 1 0 15h-5" stroke="#6b63e0" {...line} strokeWidth={5} />
      <path d="M13 21h32v25a8 8 0 0 1-8 8H21a8 8 0 0 1-8-8z" fill="#ee4b3b" />
      <ellipse cx="29" cy="21" rx="16" ry="5" fill="#5b2d1c" />
      <path d="M23 13c-3-3 2-4 0-7M34 13c-3-3 2-4 0-7" stroke="#8f88f5" {...line} />
    </Sticker>
  ),
  gradient: (
    <Sticker>
      <rect x="9" y="11" width="46" height="42" rx="9" fill="#ff8f6b" />
      <path d="M9 32h46v12a9 9 0 0 1-9 9H18a9 9 0 0 1-9-9z" fill="#a96bf0" />
      <path d="M9 27h46v11H9z" fill="#ef6fa8" />
      <circle cx="42" cy="21" r="5" fill="#ffe08a" />
      <path d="M17 18h11" stroke="#ffc6b0" {...line} />
    </Sticker>
  ),
  tag: (
    <Sticker>
      <path d="M33 8h18a5 5 0 0 1 5 5v18L33 54a5 5 0 0 1-7 0L10 38a5 5 0 0 1 0-7z" fill="#3a3a44" />
      <circle cx="46" cy="18" r="4.5" fill="#ffc94d" />
      <path d="m23 35 14-2M25 28l1 .5M34 40l1 .5" stroke="#ffc94d" {...line} strokeWidth={4} />
    </Sticker>
  ),
  search: (
    <Sticker>
      <path d="m39 40 13 13" stroke="#c9531a" {...line} strokeWidth={9} />
      <circle cx="27" cy="27" r="18" fill="#ffb066" />
      <circle cx="27" cy="27" r="12.5" fill="#e8f6ff" />
      <path d="m20 31 5-5 4 3 6-7" stroke="#2f8f5b" {...line} />
    </Sticker>
  ),
  link: (
    <Sticker>
      <rect x="17" y="7" width="30" height="50" rx="8" fill="#3b82f6" />
      <rect x="21" y="13" width="22" height="36" rx="3" fill="#dcebff" />
      <path d="m30 35-2 2a4.5 4.5 0 0 1-6-6l4-4M34 27l2-2a4.5 4.5 0 0 1 6 6l-4 4M28 34l8-7" stroke="#1d4ed8" {...line} />
    </Sticker>
  ),
  star: (
    <Sticker>
      <path d="m32 8 7 16 17 1-13 12 4 17-15-9-15 9 4-17L8 25l17-1z" fill="#ff9a5c" stroke="#ff9a5c" strokeWidth="3" strokeLinejoin="round" />
    </Sticker>
  ),
  shipped: (
    <Sticker>
      <rect x="8" y="14" width="42" height="34" rx="6" fill="#2a2a30" stroke="#55555f" strokeWidth="2" />
      <path d="M8 23h42" stroke="#55555f" strokeWidth="2" />
      <circle cx="14" cy="18.5" r="1.8" fill="#ff6b5e" />
      <circle cx="20" cy="18.5" r="1.8" fill="#ffc94d" />
      <path d="M15 31h13M15 38h20" stroke="#7d7d8a" {...line} />
      <circle cx="48" cy="46" r="9" fill="#54a2ff" />
      <path d="m44 46 3 3 5-6" stroke="#0a2a55" {...line} />
    </Sticker>
  ),
  handshake: (
    <Sticker>
      <path d="M10 26h44v26a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#3b82f6" />
      <rect x="7" y="18" width="50" height="11" rx="3" fill="#60a5fa" />
      <path d="M32 18v38" stroke="#ffc94d" strokeWidth="7" />
      <path d="M32 17c-4-10-16-11-15-4 0 4 8 5 15 4zm0 0c4-10 16-11 15-4 0 4-8 5-15 4z" fill="none" stroke="#ffc94d" strokeWidth="4" />
    </Sticker>
  ),
  focus: (
    <Sticker>
      <circle cx="29" cy="35" r="21" fill="#f05b4f" />
      <circle cx="29" cy="35" r="14.5" fill="#fff4ec" />
      <circle cx="29" cy="35" r="8" fill="#f05b4f" />
      <path d="m29 35 20-20" stroke="#ffc94d" {...line} strokeWidth={4} />
      <path d="M46 18V9l8-3v7l6 1-5 6z" fill="#ffc94d" />
    </Sticker>
  ),
}

export type StickerName = keyof typeof STICKERS

/** Two small characters that sit on top of the about heading. */
export function BoxBuddy() {
  return (
    <svg viewBox="0 0 80 70" className="buddy" aria-hidden="true">
      <path d="M17 30 26 8l10 14M44 22 54 8l9 22" fill="#e0692a" />
      <rect x="13" y="19" width="54" height="42" rx="15" fill="#ff8a4c" />
      <path d="M13 34h54v7H13z" fill="#e0692a" />
      <g className="blink">
        <circle cx="29" cy="37" r="7" fill="#fff" />
        <circle cx="51" cy="37" r="7" fill="#fff" />
        <circle cx="31" cy="38" r="3.5" fill="#2b1a12" />
        <circle cx="53" cy="38" r="3.5" fill="#2b1a12" />
      </g>
      <path d="M36 50c2 2.5 6 2.5 8 0" stroke="#7a2f0c" {...line} />
      <rect x="20" y="56" width="14" height="11" rx="5.5" fill="#ffa56f" />
      <rect x="46" y="56" width="14" height="11" rx="5.5" fill="#ffa56f" />
    </svg>
  )
}

export function CloudBuddy() {
  return (
    <svg viewBox="0 0 80 70" className="buddy" aria-hidden="true">
      <path d="M20 60a15 15 0 0 1-3-29 16 16 0 0 1 25-15 15 15 0 0 1 21 15 15 15 0 0 1-1 29z" fill="#9fdcff" />
      <path d="M20 60a15 15 0 0 1-9-7c12 3 40 4 60-2a15 15 0 0 1-9 9z" fill="#5fb3ea" />
      <path d="M27 39c1.5-4 6-4 7.5 0M47 39c1.5-4 6-4 7.5 0" stroke="#123a5a" {...line} />
      <path d="M37 46c2 2.5 5.5 2.5 7.5 0" stroke="#123a5a" {...line} />
      <circle cx="24" cy="46" r="3.5" fill="#ffaecb" />
      <circle cx="58" cy="46" r="3.5" fill="#ffaecb" />
      <rect x="20" y="56" width="14" height="11" rx="5.5" fill="#c5eaff" />
      <rect x="47" y="56" width="14" height="11" rx="5.5" fill="#c5eaff" />
    </svg>
  )
}

export function Satellite() {
  return (
    <svg viewBox="0 0 64 48" className="satellite" aria-hidden="true">
      <g transform="rotate(-28 32 24)">
        <path d="M19 24h26" stroke="#8fb4d8" strokeWidth="3" />
        <path d="M2 17h17v14H2zM45 17h17v14H45z" fill="#2563a8" stroke="#8cc8ff" strokeWidth="1.5" />
        <path d="M2 24h17M45 24h17M7.7 17v14M13.3 17v14M50.7 17v14M56.3 17v14" stroke="#8cc8ff" />
        <rect x="26" y="15" width="12" height="18" rx="2" fill="#e8f3ff" />
        <path d="M27 11a5 5 0 0 0 10 0z" fill="#b8d6f2" />
        <path d="M32 11V6" stroke="#b8d6f2" strokeWidth="2" />
      </g>
    </svg>
  )
}
