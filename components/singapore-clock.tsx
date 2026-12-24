'use client'

import { useEffect, useState } from 'react'
import { skyAt } from './theme'

const format = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Singapore',
})

/** The time in Singapore. Also keeps the sky in the drawings in step with it. */
export function SingaporeClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(format.format(now))
      document.documentElement.dataset.sky = skyAt(now)
    }
    update()
    const timer = setInterval(update, 10_000)
    return () => clearInterval(timer)
  }, [])

  return <span className="tabular-nums">{time || '--:--'}</span>
}
