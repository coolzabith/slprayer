import { CalendarDays, ChevronRight, Compass, MapPin, Settings, Sunrise } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePrayerTimes } from '../hooks/usePrayerTimes'
import { clockTime, friendlyDate } from '../utils/date'
import { formatPrayerTime, remaining } from '../utils/prayer'

export default function MobileDashboard({ now }: { now: Date }) {
  const { today, entries, current, next, status } = usePrayerTimes(now)
  const currentTime = today[current.key]

  return <main className="mobile-app">
    <header className="mobile-header">
      <div><p>ASSALAMU ALAIKUM</p><h1>Prayer <em>Orbit</em></h1></div>
      <button className="location-button" aria-label="Prayer location"><MapPin size={17}/></button>
    </header>

    <div className="mobile-date"><CalendarDays size={13}/><span>{friendlyDate(now)}</span><i/><strong>{clockTime(now)}</strong></div>

    <motion.section className="mobile-orbit" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5 }}>
      <div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><span className="orbit-dot dot-a"/><span className="orbit-dot dot-b"/>
      <div className="orbit-core"><p>CURRENT PRAYER</p><h2>{current.name}</h2><time>{formatPrayerTime(currentTime)}</time><span>IN PROGRESS</span></div>
    </motion.section>

    <section className="mobile-next-card">
      <div><p>UP NEXT</p><h3>{next.name}</h3><span>{formatPrayerTime(today[next.key])}</span></div>
      <div className="mobile-countdown"><small>BEGINS IN</small><strong>{remaining(next.time, now)}</strong></div>
    </section>

    <section className="mobile-schedule">
      <div className="mobile-section-heading"><div><p>TODAY'S SCHEDULE</p><span>Sunrise {formatPrayerTime(today.sunrise)}</span></div><button aria-label="View full prayer schedule">View all <ChevronRight size={15}/></button></div>
      <div className="mobile-prayer-list">{entries.map((entry, index) => {
        const state = status(entry.name)
        return <motion.div className={`mobile-prayer-row ${state}`} key={entry.key} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .07 }}>
          <span className="mobile-prayer-icon">{entry.icon}</span><b>{entry.name}</b><time>{formatPrayerTime(today[entry.key])}</time><i>{state === 'completed' ? 'DONE' : state === 'active' ? 'NOW' : state === 'next' ? 'NEXT' : ''}</i>
        </motion.div>
      })}</div>
    </section>

    <nav className="mobile-nav" aria-label="Primary navigation"><button className="selected"><Compass size={20}/><span>Today</span></button><button><CalendarDays size={20}/><span>Calendar</span></button><button><Sunrise size={20}/><span>Qibla</span></button><button><Settings size={20}/><span>Settings</span></button></nav>
  </main>
}
