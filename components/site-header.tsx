'use client'

import { useEffect, useRef, useState } from 'react'
import { GITHUB_URL, SECTIONS, WORK, X_URL } from '../app/content'
import { MoonIcon, SearchIcon, SunIcon } from './icons'
import { toggleTheme } from './theme'

const COMMANDS = [
  ...SECTIONS.map(({ id, name }) => ({ name, group: 'Go to', href: `#${id}` })),
  ...WORK.flatMap(({ projects }) => projects.map(({ name, href }) => ({ name, group: 'Work', href }))),
  { name: 'GitHub', group: 'Social', href: GITHUB_URL },
  { name: 'X (Twitter)', group: 'Social', href: X_URL },
]

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = SECTIONS.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        return top !== undefined && top < window.innerHeight * 0.4
      })
      setActive((atEnd ? SECTIONS : passed).at(-1)?.id ?? '')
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

  return active
}

export function SiteHeader() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const active = useActiveSection()

  const openSearch = () => {
    setQuery('')
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openSearch()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = COMMANDS.filter(({ name, group }) =>
    `${name} ${group}`.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <>
      <header className="nav-bar">
        <nav aria-label="Main" className="flex">
          {SECTIONS.map(({ id, name }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id || undefined}
              className={id === 'about' ? 'nav-link max-sm:hidden' : 'nav-link'}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="flex border-l pl-1">
          <button type="button" onClick={openSearch} aria-label="Search" className="nav-icon">
            <SearchIcon className="size-4" />
          </button>
          <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" className="nav-icon">
            <MoonIcon className="theme-moon size-4" />
            <SunIcon className="theme-sun size-4" />
          </button>
        </div>
      </header>

      <dialog
        ref={dialog}
        aria-label="Search"
        className="command"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault()
            dialog.current?.querySelector('a')?.click()
          }}
          className="flex items-center gap-3 border-b px-5 text-muted-foreground"
        >
          <SearchIcon className="size-4 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects and sections"
            aria-label="Search projects and sections"
            className="h-14 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
        </form>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.map(({ name, group, href }) => (
            <li key={href + name}>
              <a
                href={href}
                onClick={() => dialog.current?.close()}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex h-11 items-center justify-between rounded-xl px-3 hover:bg-muted"
              >
                {name}
                <span className="text-sm text-muted-foreground">{group}</span>
              </a>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-muted-foreground">Nothing found. Try a project name.</li>
          )}
        </ul>
      </dialog>
    </>
  )
}
