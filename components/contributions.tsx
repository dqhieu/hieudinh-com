import { STICKERS } from './stickers'

type Day = { date: string; count: number }

const DAY = 24 * 60 * 60

/** The last year of public GitHub activity, or null when the service is unavailable. */
export async function getContributions(): Promise<Day[] | null> {
  try {
    const response = await fetch('https://github-contributions-api.jogruber.de/v4/dqhieu?y=last', {
      next: { revalidate: DAY },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return null
    const { contributions } = (await response.json()) as { contributions?: Day[] }
    return contributions?.length ? contributions : null
  } catch {
    return null
  }
}

/** Splits active days into four equal groups, so one huge day does not flatten the rest. */
function levels(days: Day[]) {
  const counts = days.map((day) => day.count).filter(Boolean).sort((a, b) => a - b)
  const cuts = [0.25, 0.5, 0.75].map((q) => counts[Math.floor(counts.length * q)] ?? 0)
  return (count: number) => (count === 0 ? 0 : 1 + cuts.filter((cut) => count > cut).length)
}

const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay()
const month = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })

export function Contributions({ days }: { days: Day[] }) {
  const level = levels(days)
  const best = days.reduce((a, b) => (b.count > a.count ? b : a))
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const offset = weekday(days[0].date)
  const weeks = Math.ceil((days.length + offset) / 7)
  const months = days
    .map((day, index) => ({ day, column: Math.floor((index + offset) / 7) }))
    .filter(({ day }) => day.date.endsWith('-01'))

  return (
    <div className="px-2 pb-7 pt-2">
      <p className="sr-only">{total.toLocaleString('en-US')} GitHub contributions in the last year.</p>
      {/* Right to left, so small screens start at the most recent week. */}
      <div className="overflow-x-auto [direction:rtl] [scrollbar-width:none]" aria-hidden="true">
        <div className="min-w-[742px] [direction:ltr]">
          <div className="relative h-5 font-mono text-[10px] leading-[15px] text-muted-foreground">
            {months.map(({ day, column }) => (
              <span key={day.date} className="absolute" style={{ left: `${(column / weeks) * 100}%` }}>
                {month(day.date)}
              </span>
            ))}
          </div>
          <div className="heatmap" style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}>
            {days.map((day, index) => (
              <span
                key={day.date}
                title={`${day.count} on ${day.date}`}
                data-level={day === best ? undefined : level(day.count)}
                style={index === 0 ? { gridRowStart: offset + 1 } : undefined}
              >
                {day === best ? STICKERS.star : day.count || ''}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[10px] leading-[15px] text-muted-foreground">
        Less
        {[0, 1, 2, 3, 4].map((step) => (
          <span key={step} className="size-1.5 rounded-full" style={{ background: `var(--heat-${step})` }} />
        ))}
        More
        <span className="ml-2 flex items-center gap-1">
          <span className="size-3">{STICKERS.star}</span>
          Best day, {best.count}
        </span>
      </div>
    </div>
  )
}
