import type { BrandName } from '../components/brand-icon'
import type { StickerName } from '../components/stickers'

export type Project = {
  name: string
  description: string
  href: string
  sticker: StickerName
  /** Screenshot shown on hover. Falls back to the sticker. */
  preview?: string
}

export const WORK: { label: string; projects: Project[] }[] = [
  {
    label: 'Now',
    projects: [
      {
        name: 'GrokBots',
        description: 'Templates and prompts for the best Grok Bots',
        href: 'https://grokbots.best',
        sticker: 'grokbots',
        preview: '/assets/previews/grokbots.webp',
      },
      {
        name: 'Compresto',
        description: 'Video, image & PDF compression for macOS',
        href: 'https://compresto.app',
        sticker: 'compresto',
        preview: '/assets/previews/compresto.webp',
      },
      {
        name: 'Steps: Workout & Pedometer',
        description: 'Stay motivated with every step and workout on iOS',
        href: 'https://getsteps.app',
        sticker: 'steps',
        preview: '/assets/previews/steps.webp',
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
        preview: '/assets/previews/expensebuddy.webp',
      },
      {
        name: 'Xnapper',
        description: 'Beautiful screenshots, instantly, on macOS',
        href: 'https://xnapper.com',
        sticker: 'xnapper',
        preview: '/assets/previews/xnapper.webp',
      },
    ],
  },
]

export const OPEN_SOURCE: { name: string; description: string; repo: string; sticker: StickerName }[] = [
  {
    name: 'UIGradient',
    description: 'A simple and powerful Swift library for gradient layers, images and colors.',
    repo: 'UIGradient',
    sticker: 'gradient',
  },
  {
    name: 'Black Friday Deals',
    description: 'Black Friday and Cyber Monday discounts for apps, SaaS, books and courses.',
    repo: 'black-friday-deals',
    sticker: 'tag',
  },
  {
    name: 'GSC SEO Autopilot',
    description: 'An automated Search Console and SEO content pipeline for Claude Code.',
    repo: 'gsc-seo-autopilot',
    sticker: 'search',
  },
  {
    name: 'Deeplink Buddy',
    description: 'Manage and run deep links in the iOS simulator.',
    repo: 'DeeplinkBuddyApp',
    sticker: 'link',
  },
]

export const STACK: { name: string; icon: BrandName }[] = [
  { name: 'Swift', icon: 'swift' },
  { name: 'SwiftUI', icon: 'swift' },
  { name: 'AppKit', icon: 'apple' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
]

export const SECTIONS = [
  { id: 'work', name: 'Work' },
  { id: 'open-source', name: 'Open source' },
  { id: 'about', name: 'About' },
  { id: 'hello', name: 'Say hi' },
]

export const GITHUB_URL = 'https://github.com/dqhieu'
export const X_URL = 'https://twitter.com/hieudinh_'
