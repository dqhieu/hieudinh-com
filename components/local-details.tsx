'use client'

import { useEffect, useState } from 'react'

const greetingFor = (hour: number) =>
  hour < 5 ? 'Good night!' : hour < 12 ? 'Good morning!' : hour < 18 ? 'Good afternoon!' : 'Good evening!'

/** Greets by the visitor's own clock. The server renders a neutral greeting. */
export function Greeting() {
  const [text, setText] = useState('Hello there!')
  useEffect(() => setText(greetingFor(new Date().getHours())), [])
  return <>{text}</>
}

/** The current time in Singapore. */
export function SingaporeTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Singapore',
    })
    const update = () => setTime(format.format(new Date()))
    update()
    const timer = setInterval(update, 10_000)
    return () => clearInterval(timer)
  }, [])
  return <span className="tabular-nums">{time || '--:--'}</span>
}
