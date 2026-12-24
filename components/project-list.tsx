'use client'

import { useRef, useState, type PointerEvent } from 'react'
import { WORK, type Project } from '../app/content'
import { ArrowUpRight } from './icons'
import { STICKERS } from './stickers'

const CARD = { width: 300, height: 170, gap: 24 }

export function ProjectList() {
  const [active, setActive] = useState<Project | null>(null)
  const [shown, setShown] = useState(false)
  const card = useRef<HTMLDivElement>(null)

  const place = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !card.current) return
    const flip = event.clientX + CARD.gap + CARD.width > window.innerWidth
    const x = flip ? event.clientX - CARD.gap - CARD.width : event.clientX + CARD.gap
    const y = Math.min(Math.max(event.clientY - CARD.height / 2, 12), window.innerHeight - CARD.height - 12)
    card.current.style.translate = `${x}px ${y}px`
  }

  const show = (event: PointerEvent, project: Project) => {
    if (event.pointerType !== 'mouse' || !project.preview) return
    place(event)
    setActive(project)
    setShown(true)
  }

  return (
    <div className="flex flex-col gap-8" onPointerMove={place}>
      {WORK.map(({ label, projects }) => (
        <div key={label}>
          <h3 className="mb-2 text-sm text-muted-foreground">{label}</h3>
          <ul className="panel p-2">
            {projects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={(event) => show(event, project)}
                  onPointerLeave={() => setShown(false)}
                  className="row group flex items-center gap-4 rounded-2xl p-3"
                >
                  <span className="sticker size-12 shrink-0">{STICKERS[project.sticker]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{project.name}</span>
                    <span className="block text-[15px] leading-snug text-muted-foreground">{project.description}</span>
                  </span>
                  <ArrowUpRight className="arrow size-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div ref={card} className="preview-card" data-shown={shown} aria-hidden="true">
        {active?.preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={active.preview} alt="" width={640} height={355} />
        )}
      </div>
    </div>
  )
}
