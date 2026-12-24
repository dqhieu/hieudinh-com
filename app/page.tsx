import Image from 'next/image'
import type { ReactNode } from 'react'
import { STICKERS } from '../components/stickers'

type Project = {
  name: string
  description: string
  href: string
  sticker: keyof typeof STICKERS
}

const WORK: { label: string; projects: Project[] }[] = [
  {
    label: 'Now',
    projects: [
      {
        name: 'GrokBots',
        description: 'Templates and prompts for the best Grok Bots',
        href: 'https://grokbots.best',
        sticker: 'grokbots',
      },
      {
        name: 'Compresto',
        description: 'Video, image & PDF compression for macOS',
        href: 'https://compresto.app',
        sticker: 'compresto',
      },
      {
        name: 'Steps: Workout & Pedometer',
        description: 'Stay motivated with every step and workout on iOS',
        href: 'https://getsteps.app',
        sticker: 'steps',
      },
      {
        name: 'Silica Editor',
        description: 'Lightweight code editor for macOS, made of glass',
        href: 'https://github.com/dqhieu/Silica',
        sticker: 'silica',
      },
    ],
  },
  {
    label: 'Acquired',
    projects: [
      {
        name: 'Expense Buddy',
        description: 'Expense and budget tracking on iOS',
        href: 'https://expensebuddy.app',
        sticker: 'expensebuddy',
      },
      {
        name: 'Xnapper',
        description: 'Beautiful screenshots, instantly, on macOS',
        href: 'https://xnapper.com',
        sticker: 'xnapper',
      },
    ],
  },
]

const STACK = [
  { group: 'Language', items: ['Swift', 'TypeScript'] },
  { group: 'Apps', items: ['SwiftUI', 'AppKit'] },
  { group: 'Web', items: ['Next.js', 'React', 'Tailwind CSS'] },
]

const ABOUT = [
  'I design, build and ship small apps for macOS and iOS.',
  'Two of them, Expense Buddy and Xnapper, have been acquired.',
  'I care about focus and simplicity, in the product and in how it feels to use.',
]

const NAV = [
  { name: 'Work', href: '#work' },
  { name: 'Stack', href: '#stack' },
  { name: 'About', href: '#about' },
]

const SOCIALS = [
  { name: 'X', handle: '@hieudinh_', href: 'https://twitter.com/hieudinh_', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )},
  { name: 'GitHub', handle: '@dqhieu', href: 'https://github.com/dqhieu', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )},
  { name: 'Product Hunt', handle: '@hieudinh', href: 'https://www.producthunt.com/@hieudinh', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.604 8.4h-3.405V12h3.405c.995 0 1.801-.806 1.801-1.801 0-.993-.806-1.799-1.801-1.799zM12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm1.604 14.4h-3.405V18H7.801V6h5.804c2.319 0 4.2 1.88 4.2 4.199 0 2.321-1.881 4.201-4.201 4.201z" />
    </svg>
  )},
  { name: 'LinkedIn', handle: 'in/dinhquanghieu', href: 'https://www.linkedin.com/in/dinhquanghieu/', icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )},
]

function ExternalArrow() {
  return (
    <svg className="arrow h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <h2 id={`${id}-title`} className="mb-4 text-xl font-medium tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Hieu Dinh',
    url: 'https://hieudinh.com',
    jobTitle: 'Software Engineer',
    homeLocation: { '@type': 'Place', name: 'Singapore' },
    sameAs: [
      'https://twitter.com/hieudinh_',
      'https://github.com/dqhieu',
      'https://www.producthunt.com/@hieudinh',
      'https://www.linkedin.com/in/dinhquanghieu/',
    ],
  }

  return (
    <div className="home min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-10 bg-background/85 backdrop-blur-md">
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-2xl items-center justify-between px-5 text-sm text-muted-foreground"
        >
          <div className="-ml-2 flex">
            {NAV.map((item) => (
              <a key={item.name} href={item.href} className="nav-link">
                {item.name}
              </a>
            ))}
          </div>
          <a
            href="https://github.com/dqhieu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="nav-link -mr-2"
          >
            {SOCIALS.find((social) => social.name === 'GitHub')?.icon}
          </a>
        </nav>
      </header>

      <main className="mx-auto flex max-w-2xl flex-col gap-16 px-5 pb-16 pt-12 sm:gap-20 sm:pt-20">
        <section className="animate-fade-rise">
          <div className="flex items-center gap-4">
            <div className="avatar relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
              <Image
                src="/assets/profile_photo.jpg"
                alt="Hieu Dinh"
                width={192}
                height={192}
                priority
                className="absolute left-[-9px] top-[-31px] h-[160px] w-[160px] max-w-none"
              />
            </div>
            <div>
              <p className="font-medium">Hieu Dinh</p>
              <p className="text-muted-foreground">Singapore</p>
            </div>
          </div>
          <h1 className="mt-8 text-4xl font-medium leading-[1.1] tracking-tight [text-wrap:balance] sm:text-5xl">
            I build tools that simplify everyday life.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Software engineer and indie hacker crafting apps for macOS and iOS, including
            Compresto and Steps.
          </p>
        </section>

        <Section id="work" title="Work">
          <div className="flex flex-col gap-8">
            {WORK.map((group) => (
              <div key={group.label}>
                <h3 className="mb-2 text-sm text-muted-foreground">{group.label}</h3>
                <ul className="-mx-3">
                  {group.projects.map((project) => (
                    <li key={project.name}>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="row flex items-center gap-4 rounded-2xl p-3"
                      >
                        {STICKERS[project.sticker]}
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{project.name}</span>
                          <span className="block text-muted-foreground [text-wrap:pretty]">
                            {project.description}
                          </span>
                        </span>
                        <ExternalArrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="socials" title="Socials">
          <ul className="grid gap-2 sm:grid-cols-2">
            {SOCIALS.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row flex items-center gap-3 rounded-2xl bg-card p-4"
                >
                  {social.icon}
                  <span className="font-medium">{social.name}</span>
                  <span className="ml-auto truncate text-sm text-muted-foreground">
                    {social.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="Stack">
          <dl className="flex flex-col gap-4">
            {STACK.map(({ group, items }) => (
              <div key={group} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <dt className="w-28 shrink-0 text-muted-foreground">{group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="rounded-lg bg-card px-3 py-1.5 text-sm">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="about" title="Hello there">
          <ul className="flex list-disc flex-col gap-3 pl-5 leading-relaxed text-muted-foreground marker:text-foreground/30">
            {ABOUT.map((item) => (
              <li key={item} className="pl-1 [text-wrap:pretty]">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <footer className="text-sm text-muted-foreground">Made in Singapore by Hieu Dinh</footer>
      </main>
    </div>
  )
}
