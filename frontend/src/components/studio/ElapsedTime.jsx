import { useEffect, useState } from 'react'
import { formatDuration } from '../../utils/format.js'

/** Counts up from the moment it is mounted. */
export default function ElapsedTime() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const startedAt = Date.now()
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <span className="elapsed" aria-hidden="true">
      {formatDuration(seconds)}
    </span>
  )
}
