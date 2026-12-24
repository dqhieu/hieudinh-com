import type { StickerName } from '../components/stickers'

export type Project = {
  name: string
  description: string
  href: string
  icon: string
  /** For icons that would vanish on the dark background. */
  iconDark?: string
  /** Screenshot shown on hover. Falls back to the icon. */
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
        icon: '/assets/icons/grokbots.webp',
        iconDark: '/assets/icons/grokbots-dark.webp',
        preview: '/assets/previews/grokbots.webp',
      },
      {
        name: 'Compresto',
        description: 'Video, image & PDF compression for macOS',
        href: 'https://compresto.app',
        icon: '/assets/icons/compresto.webp',
        preview: '/assets/previews/compresto.webp',
      },
      {
        name: 'Steps: Workout & Pedometer',
        description: 'Stay motivated with every step and workout on iOS',
        href: 'https://getsteps.app',
        icon: '/assets/icons/steps.webp',
        preview: '/assets/previews/steps.webp',
      },
      {
        name: 'Silica Editor',
        description: 'Lightweight code editor for macOS, made of glass',
        href: 'https://github.com/dqhieu/Silica',
        icon: '/assets/icons/silica.webp',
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
        icon: '/assets/icons/expensebuddy.webp',
        preview: '/assets/previews/expensebuddy.webp',
      },
      {
        name: 'Xnapper',
        description: 'Beautiful screenshots, instantly, on macOS',
        href: 'https://xnapper.com',
        icon: '/assets/icons/xnapper.webp',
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

export const SECTIONS = [
  { id: 'hero', name: 'Intro' },
  { id: 'work', name: 'Work' },
  { id: 'socials', name: 'Socials' },
  { id: 'open-source', name: 'Open source' },
  { id: 'activity', name: 'Activity' },
  { id: 'hello', name: 'Say hi' },
]

/** Snow over the header rooftop. Set to false when winter ends. */
export const SNOW = true

export const X_URL = 'https://twitter.com/hieudinh_'
export const GITHUB_URL = 'https://github.com/dqhieu'
