import { useEffect, useState } from 'react'

export function useLiveClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer: number | undefined

    const tick = () => setNow(new Date())

    const start = () => {
      if (timer != null) return
      tick()
      timer = window.setInterval(tick, 1000)
    }

    const stop = () => {
      if (timer == null) return
      window.clearInterval(timer)
      timer = undefined
    }

    const sync = () => {
      if (document.visibilityState === 'visible') start()
      else stop()
    }

    sync()
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pagehide', stop)
    window.addEventListener('pageshow', sync)
    window.addEventListener('focus', start)
    window.addEventListener('blur', stop)

    return () => {
      stop()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pagehide', stop)
      window.removeEventListener('pageshow', sync)
      window.removeEventListener('focus', start)
      window.removeEventListener('blur', stop)
    }
  }, [])

  return now
}
