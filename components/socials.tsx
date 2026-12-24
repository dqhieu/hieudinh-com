import type { ReactNode } from 'react'
import { GitHubIcon } from './icons'

const icon = (d: string) => (
  <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
)

const SOCIALS: { name: string; handle: string; href: string; icon: ReactNode }[] = [
  {
    name: 'GitHub',
    handle: '@dqhieu',
    href: 'https://github.com/dqhieu',
    icon: <GitHubIcon className="size-5" />,
  },
  {
    name: 'X (Twitter)',
    handle: '@hieudinh_',
    href: 'https://twitter.com/hieudinh_',
    icon: icon('M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'),
  },
  {
    name: 'Product Hunt',
    handle: '@hieudinh',
    href: 'https://www.producthunt.com/@hieudinh',
    icon: icon('M13.604 8.4h-3.405V12h3.405c.995 0 1.801-.806 1.801-1.801 0-.993-.806-1.799-1.801-1.799zM12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm1.604 14.4h-3.405V18H7.801V6h5.804c2.319 0 4.2 1.88 4.2 4.199 0 2.321-1.881 4.201-4.201 4.201z'),
  },
  {
    name: 'LinkedIn',
    handle: 'in/dinhquanghieu',
    href: 'https://www.linkedin.com/in/dinhquanghieu/',
    icon: icon('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'),
  },
]

export function Socials() {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {SOCIALS.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="panel row flex h-14 items-center gap-3 px-4"
          >
            {social.icon}
            <span className="font-medium">{social.name}</span>
            <span className="ml-auto truncate text-sm text-muted-foreground">{social.handle}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
