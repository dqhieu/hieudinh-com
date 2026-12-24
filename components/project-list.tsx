'use client'

import { useRef, useState, type PointerEvent } from 'react'
import { WORK, type Project } from '../app/content'
import { ArrowUpRight } from './icons'

const CARD = { width: 288, height: 206, gap: 24 }

function AppIcon({ project: { icon, iconDark } }: { project: Project }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={256} height={256} className={iconDark && 'theme-sun'} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {iconDark && <img src={iconDark} alt="" width={256} height={256} className="theme-moon" />}
    </>
  )
}

export function ProjectList() {
  const [closed, setClosed] = useState<string[]>([])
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
    if (event.pointerType !== 'mouse') return
    place(event)
    setActive(project)
    setShown(true)
  }

  return (
    <div className="flex flex-col gap-5 px-4 sm:px-6" onPointerMove={place}>
      {WORK.map(({ label, projects }) => {
        const open = !closed.includes(label)
        return (
          <div key={label}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                onClick={() =>
                  setClosed((list) => (open ? [...list, label] : list.filter((item) => item !== label)))
                }
                className="group mb-1 flex min-h-10 select-none items-center rounded-sm px-1 py-1"
              >
                <span className="paper-label">{label}</span>
              </button>
            </h3>
            <div className="collapse-rows" data-open={open} inert={!open}>
              <ul className="min-h-0 overflow-hidden">
                {projects.map((project) => (
                  <li key={project.name}>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerEnter={(event) => show(event, project)}
                      onPointerLeave={() => setShown(false)}
                      className="project-row group flex min-h-11 items-center gap-3 rounded-sm px-2 py-2"
                    >
                      <span className="app-icon size-7 shrink-0">
                        <AppIcon project={project} />
                      </span>
                      <span className="min-w-0 flex-1 text-sm sm:truncate">
                        <span className="font-medium transition-colors group-hover:text-primary">{project.name}</span>
                        <span className="ml-2 text-muted-foreground md:ml-4">{project.description}</span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/30 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )
      })}

      <div ref={card} className="preview-card" data-shown={shown} aria-hidden="true">
        {active && (
          <div>
            {active.preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.preview} alt="" width={640} height={355} />
            ) : (
              <span className="preview-icon">
                <AppIcon project={active} />
              </span>
            )}
            <span className="truncate font-serif text-xl italic leading-none">{active.name}</span>
          </div>
        )}
      </div>
    </div>
  )
}
