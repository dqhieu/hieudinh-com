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

const month = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })

/** One bar per week, tallest for the busiest week. */
export function Contributions({ days }: { days: Day[] }) {
  const weeks = Array.from({ length: Math.ceil(days.length / 7) }, (_, index) => {
    const week = days.slice(index * 7, index * 7 + 7)
    return {
      start: week[0].date,
      total: week.reduce((sum, day) => sum + day.count, 0),
      newMonth: week.find((day) => day.date.endsWith('-01'))?.date,
    }
  })
  const most = Math.max(...weeks.map((week) => week.total), 1)
  const total = weeks.reduce((sum, week) => sum + week.total, 0)

  return (
    <div className="panel p-5 sm:p-6">
      <p className="text-muted-foreground">
        <strong className="font-display text-2xl font-semibold text-foreground">{total.toLocaleString('en-US')}</strong>{' '}
        GitHub contributions in the last year
      </p>
      <div className="bars" aria-hidden="true">
        {weeks.map((week) => (
          <span
            key={week.start}
            title={`${week.total} in the week of ${week.start}`}
            data-peak={week.total === most || undefined}
            style={{ height: `${Math.max(4, (week.total / most) * 100)}%` }}
          />
        ))}
      </div>
      <div className="relative h-4 text-xs text-muted-foreground" aria-hidden="true">
        {weeks.map(
          (week, index) =>
            week.newMonth && (
              <span
                key={week.newMonth}
                className="month absolute"
                style={{ left: `${(index / weeks.length) * 100}%` }}
              >
                {month(week.newMonth)}
              </span>
            )
        )}
      </div>
    </div>
  )
}
