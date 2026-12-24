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

export const STACK: { group: string; items: { name: string; icon: BrandName }[] }[] = [
  {
    group: 'Language',
    items: [
      { name: 'Swift', icon: 'swift' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    group: 'Apps',
    items: [
      { name: 'SwiftUI', icon: 'swift' },
      { name: 'AppKit', icon: 'apple' },
    ],
  },
  {
    group: 'Web',
    items: [
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
]

export const ABOUT: { lead: string; sticker: StickerName; rest: string }[] = [
  {
    lead: "I'm Hieu. I design, build and ship small apps",
    sticker: 'shipped',
    rest: 'for macOS and iOS.',
  },
  {
    lead: 'Two of them, Expense Buddy and Xnapper,',
    sticker: 'handshake',
    rest: 'have been acquired.',
  },
  {
    lead: 'I care about focus and simplicity',
    sticker: 'focus',
    rest: 'in the product and in how it feels to use.',
  },
]

export const SECTIONS = [
  { id: 'hero', name: 'Intro' },
  { id: 'work', name: 'Work' },
  { id: 'socials', name: 'Socials' },
  { id: 'open-source', name: 'Open source' },
  { id: 'stack', name: 'Stack' },
  { id: 'about', name: 'About' },
  { id: 'activity', name: 'Activity' },
  { id: 'hello', name: 'Say hi' },
]

export const NAV: { name: string; href: string; sticker: StickerName }[] = [
  { name: 'Work', href: '#work', sticker: 'folder' },
  { name: 'Open source', href: '#open-source', sticker: 'branches' },
  { name: 'Say hi', href: '#hello', sticker: 'chat' },
]

export const X_URL = 'https://twitter.com/hieudinh_'
export const GITHUB_URL = 'https://github.com/dqhieu'
