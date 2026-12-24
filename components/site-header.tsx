'use client'

import { useEffect, useRef, useState } from 'react'
import { GITHUB_URL, NAV, SECTIONS, WORK, X_URL } from '../app/content'
import { GitHubIcon, MoonIcon, SearchIcon, SunIcon } from './icons'
import { STICKERS } from './stickers'
import { toggleTheme } from './theme'

const COMMANDS = [
  ...SECTIONS.map(({ id, name }) => ({ name, group: 'Go to', href: `#${id}` })),
  ...WORK.flatMap(({ projects }) => projects.map(({ name, href }) => ({ name, group: 'Work', href }))),
  { name: 'GitHub', group: 'Social', href: GITHUB_URL },
  { name: 'X (Twitter)', group: 'Social', href: X_URL },
]

export function SiteHeader({ stars }: { stars: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const openSearch = () => {
    setMenuOpen(false)
    setQuery('')
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openSearch()
      }
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = COMMANDS.filter(({ name, group }) =>
    `${name} ${group}`.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <>
      <header className="header-in pointer-events-none sticky top-3 z-40 mx-auto -mb-11 flex h-11 w-full max-w-3xl items-center justify-between gap-4 px-6 sm:top-4">
        <nav aria-label="Main" className="pointer-events-auto flex items-center gap-2">
          <a href="#hero" aria-label="Hieu Dinh, back to top" className="logo">
            H
          </a>
          <div className="hidden items-center gap-1.5 pl-2 md:flex">
            {NAV.map((item, index) => (
              <a key={item.name} href={item.href} className="tab" data-accent={index === 0}>
                <span className="key rounded-full px-3">{item.name}</span>
                <span className="key w-[29px] rounded-[7px]">
                  <span className="tab-sticker size-[23px]">{STICKERS[item.sticker]}</span>
                </span>
              </a>
            ))}
          </div>
        </nav>
        <div className="pointer-events-auto flex shrink-0 items-center">
          <button type="button" onClick={openSearch} aria-label="Search" className="tab w-11 justify-center">
            <span className="key w-[29px] rounded-[7px]">
              <SearchIcon className="size-3.5" />
            </span>
          </button>
          <a
            href="https://github.com/dqhieu/Silica"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Silica on GitHub, ${stars} stars`}
            className="tab"
          >
            <span className="key gap-[5px] rounded-full px-[11px]">
              <GitHubIcon className="size-4" />
              <span className="font-mono text-[10px] font-normal">{stars}</span>
            </span>
          </a>
          <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" className="tab w-11 justify-center">
            <span className="key w-[29px] rounded-[7px]">
              <MoonIcon className="theme-moon size-3.5" />
              <SunIcon className="theme-sun size-3.5" />
            </span>
          </button>
        </div>
      </header>

      <div className="fixed bottom-6 left-6 z-[60] md:hidden">
        {menuOpen && (
          <ul id="mobile-menu" className="mobile-menu">
            {NAV.map((item) => (
              <li key={item.name}>
                <a href={item.href} onClick={() => setMenuOpen(false)} className="flex h-11 items-center gap-2 px-3 text-sm font-medium">
                  <span className="size-6">{STICKERS[item.sticker]}</span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="tab invert-keys h-11"
        >
          <span className="key rounded-full px-3">Menu</span>
          <span className="key w-[29px] rounded-[7px] text-lg font-normal">
            <span className="transition-transform duration-200" style={{ rotate: menuOpen ? '45deg' : '0deg' }}>
              +
            </span>
          </span>
        </button>
      </div>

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
          className="flex items-center gap-3 border-b px-4 text-muted-foreground"
        >
          <SearchIcon className="size-4 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects and sections"
            aria-label="Search projects and sections"
            className="h-12 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
          />
        </form>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.map(({ name, group, href }) => {
            const external = href.startsWith('http')
            return (
              <li key={href + name}>
                <a
                  href={href}
                  onClick={() => dialog.current?.close()}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="flex h-10 items-center justify-between rounded-sm px-3 text-sm hover:bg-muted"
                >
                  {name}
                  <span className="font-mono text-xs text-muted-foreground">{group}</span>
                </a>
              </li>
            )
          })}
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">Nothing found. Try a project name.</li>
          )}
        </ul>
      </dialog>
    </>
  )
}
