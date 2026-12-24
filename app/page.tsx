import Image from 'next/image'
import type { ReactNode } from 'react'
import { BrandIcon } from '../components/brand-icon'
import { Contributions, getContributions } from '../components/contributions'
import { ArrowUpRight, GitHubIcon } from '../components/icons'
import { SingaporeTime } from '../components/local-details'
import { ProjectList } from '../components/project-list'
import { HorizonCanvas, SwellCanvas } from '../components/sea-canvas'
import { SectionRail } from '../components/section-rail'
import { SiteHeader } from '../components/site-header'
import { Socials } from '../components/socials'
import { STICKERS } from '../components/stickers'
import { themeScript } from '../components/theme'
import { ABOUT, GITHUB_URL, OPEN_SOURCE, STACK, X_URL } from './content'

export const revalidate = 86400

/** Used when GitHub cannot be reached. Checked on 2026-12-24. */
const KNOWN_STARS = 401

async function getStars() {
  try {
    const response = await fetch('https://api.github.com/repos/dqhieu/Silica', {
      headers: { 'User-Agent': 'portfolio' },
      next: { revalidate },
      signal: AbortSignal.timeout(5000),
    })
    const { stargazers_count: stars } = (await response.json()) as { stargazers_count?: number }
    return typeof stars === 'number' ? stars : KNOWN_STARS
  } catch {
    return KNOWN_STARS
  }
}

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

function Section({
  id,
  title,
  note,
  children,
}: {
  id: string
  title: string
  note?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-14 border-t border-dashed pt-6">
      {note}
      <h2 id={`${id}-title`} className="section-heading">
        {title}
      </h2>
      {children}
    </section>
  )
}

/** Handwritten remark in the page margin. Only wide screens have room for it. */
function Note({ side, top, children }: { side: 'left' | 'right'; top: string; children: ReactNode }) {
  return (
    <aside className="note" data-side={side} style={{ top }}>
      <span>{children}</span>
      <svg viewBox="0 0 72 52" fill="none" aria-hidden="true">
        <path
          d="M14 4c-3 22 14 35 48 34M52 28l11 10-13 8"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </aside>
  )
}

export default async function Home() {
  const [stars, days] = await Promise.all([getStars(), getContributions()])

  return (
    <div className="home font-body antialiased">
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SiteHeader stars={stars} />
      <SectionRail />

      <div className="gutters" aria-hidden="true">
        <div />
        <div />
      </div>

      <div className="relative mx-auto w-full max-w-3xl border-x">
        <main className="flex flex-col gap-4">
          <section id="hero">
            <SwellCanvas />
            <div className="px-6 pb-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 max-sm:justify-between">
                <p className="flex items-center gap-1 font-serif text-xl leading-[39px] tracking-tight sm:text-2xl sm:leading-[39px]">
                  Hieu Dinh
                </p>
                <span className="dot-in size-2 rounded-full bg-muted max-sm:hidden" aria-hidden="true" />
                <p className="rise flex items-center gap-1.5 text-xs text-muted-foreground [--delay:160ms] sm:text-sm">
                  <span className="size-[18px]">{STICKERS.globe}</span>
                  Singapore
                </p>
              </div>
              <h1 className="rise mt-2 text-lg font-semibold leading-[1.05] tracking-tight [--delay:220ms]">
                I build tools{' '}
                <span className="sticker-in inline-flex -space-x-1 align-[-0.25em]">
                  <span className="size-[22px] -rotate-6">{STICKERS.compresto}</span>
                  <span className="size-[22px]">{STICKERS.steps}</span>
                  <span className="size-[22px] rotate-6">{STICKERS.silica}</span>
                </span>{' '}
                that simplify everyday life.
              </h1>
              <p className="rise mt-2 text-xs text-muted-foreground [--delay:300ms] sm:text-sm">
                Software engineer and indie hacker crafting apps for macOS and iOS, including Compresto and Steps.
                Everything here is made for focus and simplicity.
              </p>
            </div>
          </section>

          <Section
            id="work"
            title="Work"
            note={
              <Note side="left" top="19.5rem">
                These two found
                <br />
                new homes
              </Note>
            }
          >
            <div className="pt-3">
              <ProjectList />
            </div>
          </Section>

          <Section id="socials" title="Socials">
            <Socials />
          </Section>

          <Section
            id="open-source"
            title="Open source"
            note={
              <Note side="right" top="2.5rem">
                Free to use,
                <br />
                make it yours
              </Note>
            }
          >
            <ul className="grid sm:grid-cols-2">
              {OPEN_SOURCE.map((item) => (
                <li key={item.repo}>
                  <a
                    href={`${GITHUB_URL}/${item.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cell group flex h-full items-center gap-4 px-4 py-5"
                  >
                    <span className="size-9 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:rotate-6">
                      {STICKERS[item.sticker]}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium tracking-tight">{item.name}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`${GITHUB_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[50px] items-center justify-center gap-2 border-y text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              See all repositories
              <ArrowUpRight className="size-3.5" />
            </a>
          </Section>

          <Section id="stack" title="Stack">
            <dl>
              {STACK.map(({ group, items }, index) => (
                <div
                  key={group}
                  className="flex flex-col gap-2.5 border-b px-6 py-3.5 last:border-b-0 sm:flex-row sm:items-center sm:gap-6"
                >
                  <dt className="w-36 shrink-0 font-mono text-xs tracking-wider text-muted-foreground">
                    0{index + 1} {group}
                  </dt>
                  <dd className="flex flex-1 flex-wrap gap-2">
                    {items.map(({ name, icon }) => (
                      <span
                        key={name}
                        className="inline-flex items-center gap-1.5 rounded-[7px] border border-dashed px-3 py-1 text-sm font-medium text-muted-foreground"
                      >
                        <BrandIcon name={icon} className="size-4" />
                        {name}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <section id="about" aria-labelledby="about-title" className="scroll-mt-14 border-t border-dashed pt-14">
            <div className="relative mb-3">
              <span className="photo-sticker">
                <Image
                  src="/assets/profile_photo.jpg"
                  alt="Hieu Dinh"
                  width={240}
                  height={240}
                  className="absolute left-[-9px] top-[-31px] h-[160px] w-[160px] max-w-none"
                />
              </span>
              <h2 id="about-title" className="section-heading serif-heading">
                Hi, I&apos;m Hieu
              </h2>
            </div>
            <ul className="list-disc space-y-2 pb-2 pl-10 pr-6 marker:text-muted-foreground/40">
              {ABOUT.map(({ lead, sticker, rest }) => (
                <li key={lead} className="pl-1 leading-8 text-muted-foreground">
                  <span className="font-medium text-foreground">{lead}</span>{' '}
                  <span className="mx-1 inline-block size-8 align-[-0.6em]">{STICKERS[sticker]}</span> {rest}
                </li>
              ))}
            </ul>
          </section>

          {days && (
            <Section
              id="activity"
              title="Activity"
              note={
                <Note side="right" top="2.5rem">
                  A year of
                  <br />
                  GitHub activity
                </Note>
              }
            >
              <Contributions days={days} />
            </Section>
          )}
        </main>

        <footer id="hello" className="relative overflow-hidden border-t border-dashed">
          <div className="relative z-10 flex flex-col items-center px-6 pt-14 sm:pt-20">
            <p className="max-w-sm text-balance text-center font-serif text-2xl italic leading-snug">
              Tools that simplify everyday life.
            </p>
            <div className="mt-7 flex items-center gap-2.5">
              <span className="relative size-7 overflow-hidden rounded-md">
                <Image
                  src="/assets/profile_photo.jpg"
                  alt=""
                  width={140}
                  height={140}
                  className="absolute left-[-4px] top-[-14px] h-[70px] w-[70px] max-w-none"
                />
              </span>
              <span className="text-xs leading-[14px]">
                <span className="block font-medium">Based in Singapore.</span>
                <span className="block text-[11px] text-muted-foreground">
                  It is <SingaporeTime /> here right now
                </span>
              </span>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-3 flex min-h-11 items-center gap-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <GitHubIcon className="size-3" />
                @dqhieu
              </a>
            </div>
            <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-muted-foreground">
              Made with &lt;3 in Singapore.
            </p>
            <a
              href="https://compresto.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex h-9 items-center gap-2 rounded-full bg-secondary px-3.5 text-[13px] font-medium transition active:translate-y-px"
            >
              <span className="flex -space-x-1.5">
                <span className="size-5 -rotate-12 transition-transform duration-300 group-hover:-translate-x-0.5">
                  {STICKERS.xnapper}
                </span>
                <span className="relative z-10 size-5 transition-transform duration-300 group-hover:-translate-y-0.5">
                  {STICKERS.compresto}
                </span>
                <span className="size-5 rotate-12 transition-transform duration-300 group-hover:translate-x-0.5">
                  {STICKERS.steps}
                </span>
              </span>
              Explore Compresto
              <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-foreground" />
            </a>
          </div>

          <div className="relative mt-5 h-48 sm:h-52">
            <HorizonCanvas />
            <div className="absolute inset-x-4 top-[62%] flex -translate-y-1/2 justify-center">
              <a href={X_URL} target="_blank" rel="noopener noreferrer" className="glass">
                Say hi to me on <strong>X @hieudinh_</strong>
              </a>
            </div>
          </div>
        </footer>
      </div>

      <div className="bottom-fade" aria-hidden="true" />
    </div>
  )
}
