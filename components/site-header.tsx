'use client'

import { useEffect, useState } from 'react'
import { NAV } from '../app/content'
import { MoonIcon, SunIcon } from './icons'
import { STICKERS } from './stickers'
import { toggleTheme } from './theme'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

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
    </>
  )
}
