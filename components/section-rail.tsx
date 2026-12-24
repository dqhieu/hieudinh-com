'use client'

import { useEffect, useState } from 'react'
import { SECTIONS } from '../app/content'

const WIDTHS = [56, 44, 36]

/** Left edge marks, one per section. The current section has the longest mark. */
export function SectionRail() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = 0
      SECTIONS.forEach(({ id }, index) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top < window.innerHeight * 0.4) current = index
      })
      setActive(atEnd ? SECTIONS.length - 1 : current)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <nav aria-label="Sections" className="fixed left-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
      {SECTIONS.map(({ id, name }, index) => (
        <a key={id} href={`#${id}`} aria-label={name} aria-current={index === active || undefined} className="rail-mark">
          <span style={{ width: WIDTHS[Math.abs(index - active)] ?? 28 }} />
          <em>{name}</em>
        </a>
      ))}
    </nav>
  )
}
