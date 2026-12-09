import { motion } from 'framer-motion'
import { CalendarDays, ListChecks, Settings, Sunrise, Volume2, VolumeX } from 'lucide-react'
import { useState } from 'react'
import Clock from './Clock'
import Countdown from './Countdown'
import MonthPicker from './MonthPicker'
import PrayerCard from './PrayerCard'
import PrayerProgress from './PrayerProgress'
import { friendlyDate } from '../utils/date'
import { formatPrayerTime } from '../utils/prayer'
import { availableMonths, scheduleForMonth, usePrayerTimes } from '../hooks/usePrayerTimes'
import type { useFuturisticSound } from '../hooks/useFuturisticSound'
import type { useThemeVariant } from '../hooks/useThemeVariant'

type DashboardProps = {
  now: Date
  soundControls: ReturnType<typeof useFuturisticSound>
  themeControls: ReturnType<typeof useThemeVariant>
}

export default function PrayerDashboard({ now, soundControls, themeControls }: DashboardProps) {
  const { today, entries, current, next, currentIndex, status } = usePrayerTimes(now)
  const [selectedMonth, setSelectedMonth] = useState(() => availableMonths.find(month => month.value === today.date.slice(0, 2))?.value ?? availableMonths[0].value)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [tableOpen, setTableOpen] = useState(false)
  const tableDays = scheduleForMonth(selectedMonth)
  const chooseMonth = (value: string) => {
    soundControls.blip()
    setSelectedMonth(value)
  }

  return <main className="shell"><header><div className="brand"><span className="brand-mark">✦</span><div><p>SALAH ORBIT</p><h1>Islamic Dashboard</h1></div></div><div className="date-area"><Clock now={now}/><span><CalendarDays size={14}/>{friendlyDate(now)}</span></div></header>
    <section className="dashboard-toolbar glass">
      <button className={`table-toggle ${tableOpen ? 'selected' : ''}`} onClick={() => { soundControls.blip(); setTableOpen(value => !value) }}><ListChecks size={17}/>{tableOpen ? 'Hide Time Table' : 'Prayer Time Table'}</button>
      <button className="icon-action" onClick={() => { soundControls.blip(); setSettingsOpen(value => !value) }} aria-label="Open settings"><Settings size={17}/></button>
    </section>
    {settingsOpen && <motion.section className="settings-panel glass" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="settings-heading"><span>FUTURISTIC SETTINGS</span><strong>Theme + sound controls</strong></div>
      <div className="theme-grid">{themeControls.themes.map(theme => <button key={theme.id} className={themeControls.theme === theme.id ? 'selected' : ''} onClick={() => { soundControls.blip(); themeControls.setTheme(theme.id) }}>
        <span>{theme.label}</span><i>{theme.colors.map(color => <b key={color} style={{ background: color }}/>)}</i>
      </button>)}</div>
      <div className="toggle-grid">
        <button className={soundControls.enabled ? 'selected' : ''} onClick={() => { soundControls.previewButtonSound(); soundControls.setEnabled(!soundControls.enabled) }}>{soundControls.enabled ? <Volume2 size={17}/> : <VolumeX size={17}/>} Button sounds</button>
        <button className={soundControls.prayerTransitionEnabled ? 'selected' : ''} onClick={() => { soundControls.previewPrayerTransitionSound(); soundControls.setPrayerTransitionEnabled(!soundControls.prayerTransitionEnabled) }}>{soundControls.prayerTransitionEnabled ? <Volume2 size={17}/> : <VolumeX size={17}/>} Prayer change sound</button>
      </div>
      <div className="sound-picker"><span>PRAYER CHANGE SOUND</span><strong>{soundControls.prayerTransitionFileName}</strong><div><button onClick={() => void soundControls.pickPrayerTransitionSound()}>Choose from files</button><button onClick={() => soundControls.previewPrayerTransitionSound()}>Preview</button></div></div>
    </motion.section>}
    <motion.section className="hero glass" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: 'easeOut' }}>
      <div className="hero-label"><span className="pulse-ring"/> LIVE PRAYER STATUS</div>
      <div className="hero-grid"><div className="now-block"><span>CURRENT PRAYER</span><h2>{current.name}</h2><time>{formatPrayerTime(current.displayTime)}</time></div><Countdown target={next.time} now={now}/><div className="next-block"><span>NEXT PRAYER</span><h3>{next.name}</h3><time>{formatPrayerTime(today[next.key])}</time><p><Sunrise size={15}/> Sunrise {formatPrayerTime(today.sunrise)}</p></div></div>
    </motion.section>
    <PrayerProgress currentIndex={currentIndex}/>
    <section className="prayer-grid">{entries.map((entry) => <PrayerCard key={entry.key} name={entry.name} icon={entry.icon} time={today[entry.key]} status={status(entry.name)}/>)}</section>
    {tableOpen && <motion.section className="prayer-table glass" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="table-head"><span>{availableMonths.find(month => month.value === selectedMonth)?.label}</span><MonthPicker months={availableMonths} value={selectedMonth} onChange={chooseMonth}/><strong>{tableDays.length} days</strong></div>
      <div className="table-scroll"><table><thead><tr><th>Date</th><th>Fajr</th><th>Sunrise</th><th>Dhuhr</th><th>Asr</th><th>Maghrib</th><th>Isha</th></tr></thead><tbody>{tableDays.map(day => <tr key={day.date} className={day.date === today.date ? 'today-row' : ''}><td>{day.date.slice(3)}</td><td>{formatPrayerTime(day.fajr)}</td><td>{formatPrayerTime(day.sunrise)}</td><td>{formatPrayerTime(day.dhuhr)}</td><td>{formatPrayerTime(day.asr)}</td><td>{formatPrayerTime(day.maghrib)}</td><td>{formatPrayerTime(day.isha)}</td></tr>)}</tbody></table></div>
    </motion.section>}
    <footer><span>DATA-DRIVEN PRAYER SCHEDULE</span><i/> <span>COLOMBO · SRI LANKA</span></footer>
  </main>
}
