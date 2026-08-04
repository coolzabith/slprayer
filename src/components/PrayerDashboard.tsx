import { motion } from 'framer-motion'
import { CalendarDays, Sunrise } from 'lucide-react'
import Clock from './Clock'
import Countdown from './Countdown'
import PrayerCard from './PrayerCard'
import PrayerProgress from './PrayerProgress'
import { friendlyDate } from '../utils/date'
import { formatPrayerTime } from '../utils/prayer'
import { usePrayerTimes } from '../hooks/usePrayerTimes'

export default function PrayerDashboard({ now }: { now: Date }) {
  const { today, entries, current, next, currentIndex, status } = usePrayerTimes(now)
  return <main className="shell"><header><div className="brand"><span className="brand-mark">✦</span><div><p>SALAH ORBIT</p><h1>Islamic Dashboard</h1></div></div><div className="date-area"><Clock now={now}/><span><CalendarDays size={14}/>{friendlyDate(now)}</span></div></header>
    <motion.section className="hero glass" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: 'easeOut' }}>
      <div className="hero-label"><span className="pulse-ring"/> LIVE PRAYER STATUS</div>
      <div className="hero-grid"><div className="now-block"><span>CURRENT PRAYER</span><h2>{current.name}</h2><time>{formatPrayerTime(current.displayTime)}</time></div><Countdown target={next.time} now={now}/><div className="next-block"><span>NEXT PRAYER</span><h3>{next.name}</h3><time>{formatPrayerTime(today[next.key])}</time><p><Sunrise size={15}/> Sunrise {formatPrayerTime(today.sunrise)}</p></div></div>
    </motion.section>
    <PrayerProgress currentIndex={currentIndex}/>
    <section className="prayer-grid">{entries.map((entry) => <PrayerCard key={entry.key} name={entry.name} icon={entry.icon} time={today[entry.key]} status={status(entry.name)}/>)}</section>
    <footer><span>DATA-DRIVEN PRAYER SCHEDULE</span><i/> <span>COLOMBO · SRI LANKA</span></footer>
  </main>
}
