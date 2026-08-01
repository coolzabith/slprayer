import { motion } from 'framer-motion'
import { formatPrayerTime, type PrayerName } from '../utils/prayer'

type Props = { name: PrayerName; icon: string; time: string; status: 'active' | 'completed' | 'next' | 'upcoming' }
export default function PrayerCard({ name, icon, time, status }: Props) {
  const label = status === 'active' ? 'ACTIVE NOW' : status === 'completed' ? 'COMPLETED' : status === 'next' ? 'UP NEXT' : 'UPCOMING'
  return <motion.article className={`prayer-card ${status}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -9, scale: 1.018 }} transition={{ type: 'spring', stiffness: 310, damping: 19 }}>
    <div className="card-top"><span className="prayer-icon">{icon}</span><span className="status-dot"/></div>
    <h3>{name}</h3><time>{formatPrayerTime(time)}</time><p>{label}{status === 'completed' && <b>✓</b>}</p>
  </motion.article>
}
