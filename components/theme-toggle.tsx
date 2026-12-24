'use client'

import { MoonIcon, SunIcon } from './icons'
import { toggleTheme } from './theme'

/** Stays in the top right corner of the frame while the page scrolls. */
export function ThemeToggle() {
  return (
    <div className="toggle-in pointer-events-none sticky top-3 z-40 mx-auto -mb-11 flex h-11 w-full max-w-3xl justify-end px-6 sm:top-4">
      <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" className="theme-toggle">
        <span className="key">
          <MoonIcon className="theme-moon size-3.5" />
          <SunIcon className="theme-sun size-3.5" />
        </span>
      </button>
    </div>
  )
}
