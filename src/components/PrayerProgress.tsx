import type { PrayerName } from '../utils/prayer'
const labels: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']
export default function PrayerProgress({ currentIndex }: { currentIndex: number }) {
  const progress = Math.max(0, Math.min(100, currentIndex / (labels.length - 1) * 100))
  return <section className="timeline"><div className="timeline-heading"><span>PRAYER TIMELINE</span><small>DAYLIGHT ORBIT</small></div><div className="timeline-track"><div className="timeline-fill" style={{ width: `${progress}%` }}/>{labels.map((label, i) => <div className={`timeline-point ${i <= currentIndex ? 'passed' : ''} ${i === currentIndex ? 'current' : ''}`} style={{ left: `${i / (labels.length - 1) * 100}%` }} key={label}><i/><b>{label}</b></div>)}</div></section>
}
