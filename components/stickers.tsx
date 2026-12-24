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
  globe: (
    <Sticker>
      <circle cx="32" cy="32" r="24" fill="#5bb8f5" />
      <path d="M14 17c6-7 13-9 20-9 2 5-3 6-4 10s-6 3-7 8-6 5-9 3-5-5 0-12zM38 27c5-4 12-3 16-1 3 9-1 17-6 22-5 0-4-6-7-9s-7-7-3-12zM19 39c5-1 9 2 9 6s-2 7-4 9c-6-3-10-8-12-13 2-2 4-2 7-2z" fill="#6cc65a" />
      <path d="M13 22c3-5 7-9 12-11" stroke="#fff" opacity=".6" {...line} />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#1c4a77" strokeWidth="2.5" />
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
}

export type StickerName = keyof typeof STICKERS
