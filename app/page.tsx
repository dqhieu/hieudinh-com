import Image from 'next/image'
import type { ReactNode } from 'react'
import { BrandIcon } from '../components/brand-icon'
import { Contributions, getContributions } from '../components/contributions'
import { ArrowUpRight } from '../components/icons'
import { ProjectList } from '../components/project-list'
import { SingaporeClock } from '../components/singapore-clock'
import { SiteHeader } from '../components/site-header'
import { Harbour, Skyline } from '../components/skyline'
import { Socials } from '../components/socials'
import { STICKERS } from '../components/stickers'
import { pageScript } from '../components/theme'
import { GITHUB_URL, OPEN_SOURCE, STACK } from './content'

export const revalidate = 86400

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

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <h2 id={`${id}-title`} className="mb-5 font-display text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default async function Home() {
  const days = await getContributions()

  return (
    <div className="home font-body antialiased">
      <script dangerouslySetInnerHTML={{ __html: pageScript }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SiteHeader />

      <main className="mx-auto flex max-w-[720px] flex-col gap-16 px-4 pt-4 sm:gap-20 sm:px-5">
        <section>
          <div className="banner h-52 sm:h-64">
            <Skyline />
          </div>
          <div className="relative px-2 sm:px-4">
            <div className="flex items-end justify-between">
              <span className="avatar">
                <Image
                  src="/assets/profile_photo.jpg"
                  alt="Hieu Dinh"
                  width={240}
                  height={240}
                  priority
                  className="absolute left-[-12px] top-[-41px] h-[210px] w-[210px] max-w-none"
                />
              </span>
              <p className="pt-3 text-sm text-muted-foreground">
                Singapore, <SingaporeClock />
              </p>
            </div>
            <p className="mt-5 text-lg text-muted-foreground">Hieu Dinh</p>
            <h1 className="mt-1 max-w-xl text-balance font-display text-[34px] font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              I build tools that simplify everyday life.
            </h1>
            <p className="mt-4 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              Software engineer and indie hacker crafting apps for macOS and iOS, including Compresto and Steps.
            </p>
          </div>
        </section>

        <Section id="work" title="Work">
          <ProjectList />
        </Section>

        <Section id="open-source" title="Open source">
          <ul className="grid gap-2 sm:grid-cols-2">
            {OPEN_SOURCE.map((item) => (
              <li key={item.repo}>
                <a
                  href={`${GITHUB_URL}/${item.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel row flex h-full flex-col p-5"
                >
                  <span className="sticker size-10">{STICKERS[item.sticker]}</span>
                  <span className="mt-4 font-medium">{item.name}</span>
                  <span className="mt-1 text-pretty text-[15px] leading-snug text-muted-foreground">
                    {item.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`${GITHUB_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 inline-flex min-h-11 items-center gap-1.5 font-medium text-primary"
          >
            See all repositories
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Section>

        <Section id="about" title="About">
          <div className="space-y-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p>
              I design, build and ship small apps for macOS and iOS. Two of them,{' '}
              <span className="text-foreground">Expense Buddy</span> and{' '}
              <span className="text-foreground">Xnapper</span>, have been acquired.
            </p>
            <p>I care about focus and simplicity, in the product and in how it feels to use.</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools I use">
            {STACK.map(({ name, icon }) => (
              <li key={name} className="panel flex h-9 items-center gap-2 !rounded-full px-3.5 text-sm">
                <BrandIcon name={icon} className="size-4 text-primary" />
                {name}
              </li>
            ))}
          </ul>
          {days && (
            <div className="mt-8">
              <Contributions days={days} />
            </div>
          )}
        </Section>

        <Section id="hello" title="Say hi">
          <Socials />
        </Section>
      </main>

      <footer className="mx-auto max-w-[720px] px-4 pb-4 pt-16 sm:px-5 sm:pb-5">
        <div className="banner h-36 sm:h-44">
          <Harbour />
        </div>
        <p className="py-4 text-center text-sm text-muted-foreground">Made in Singapore by Hieu Dinh</p>
      </footer>
    </div>
  )
}
