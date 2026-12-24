export const THEME_KEY = 'theme'

/**
 * Runs before first paint, so neither the theme nor the sky flashes.
 * The sky follows the hour in Singapore, which is always UTC+8.
 */
export const pageScript = `(function(){var d=document.documentElement.dataset,t;
try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}
d.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
var h=(new Date().getUTCHours()+8)%24;
d.sky=h<6||h>=20?'night':h<8?'dawn':h<18?'day':'dusk'})()`

export function skyAt(date: Date) {
  const hour = (date.getUTCHours() + 8) % 24
  if (hour < 6 || hour >= 20) return 'night'
  if (hour < 8) return 'dawn'
  return hour < 18 ? 'day' : 'dusk'
}

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem(THEME_KEY, next)
  } catch {
    // Storage can be blocked; the choice then lasts until reload.
  }
}
