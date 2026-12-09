import { CalendarDays, Compass, ListChecks, MapPin, RefreshCcw, Settings, Volume2, VolumeX } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { usePrayerTimes } from '../hooks/usePrayerTimes'
import { clockTime, friendlyDate } from '../utils/date'
import { formatPrayerTime, remaining } from '../utils/prayer'
import { availableMonths, scheduleForMonth } from '../hooks/usePrayerTimes'
import { useNativeQibla } from '../hooks/useNativeQibla'
import MonthPicker from './MonthPicker'
import type { useFuturisticSound } from '../hooks/useFuturisticSound'
import type { useThemeVariant } from '../hooks/useThemeVariant'

const USER_NAME_KEY = 'slprayer:mobile-user-name'

type MobileProps = {
  now: Date
  soundControls: ReturnType<typeof useFuturisticSound>
  themeControls: ReturnType<typeof useThemeVariant>
}

export default function MobileDashboard({ now, soundControls, themeControls }: MobileProps) {
  const { today, entries, current, next, status } = usePrayerTimes(now)
  const [activeTab, setActiveTab] = useState<'today' | 'table' | 'qibla' | 'settings'>('today')
  const [selectedMonth, setSelectedMonth] = useState(() => availableMonths.find(month => month.value === today.date.slice(0, 2))?.value ?? availableMonths[0].value)
  const [userName, setUserName] = useState(() => window.localStorage.getItem(USER_NAME_KEY) || 'Zabith')
  const qibla = useNativeQibla(activeTab === 'qibla')
  const navClass = qibla.isNativeAvailable ? 'four-items' : 'three-items'
  const tableDays = scheduleForMonth(selectedMonth)
  const displayName = userName.trim() || 'Zabith'
  const go = (tab: typeof activeTab) => {
    soundControls.blip()
    setActiveTab(tab)
  }
  const updateUserName = (value: string) => {
    setUserName(value)
    window.localStorage.setItem(USER_NAME_KEY, value)
  }

  return <main className="mobile-app">
    <header className="mobile-header">
      <div><p>ASSALAMU ALAIKUM</p><h1>{displayName}, <em>Pray First.</em></h1></div>
      {qibla.isNativeAvailable && <button className="location-button" onClick={() => go('qibla')} aria-label="Open Qibla"><Compass size={18}/></button>}
    </header>

    <div className="mobile-date"><CalendarDays size={13}/><span>{friendlyDate(now)}</span><i/><strong>{clockTime(now)}</strong></div>

    {activeTab === 'today' && <>
      <motion.section className="mobile-orbit" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5 }} onClick={() => soundControls.blip('orbit')}>
        <div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><span className="orbit-dot dot-a"/><span className="orbit-dot dot-b"/>
        <div className="orbit-core"><p>CURRENT PRAYER</p><h2>{current.name}</h2><time>{formatPrayerTime(current.displayTime)}</time><span>IN PROGRESS</span></div>
      </motion.section>

      <section className="mobile-next-card">
        <div><p>UP NEXT</p><h3>{next.name}</h3><span>{formatPrayerTime(today[next.key])}</span></div>
        <div className="mobile-countdown"><small>BEGINS IN</small><strong>{remaining(next.time, now)}</strong></div>
      </section>

      <section className="mobile-schedule">
        <div className="mobile-section-heading"><div><p>TODAY'S SCHEDULE</p><span>Sunrise {formatPrayerTime(today.sunrise)}</span></div></div>
        <div className="mobile-prayer-list">{entries.map((entry, index) => {
          const state = status(entry.name)
          return <motion.div className={`mobile-prayer-row ${state}`} key={entry.key} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .07 }}>
            <span className="mobile-prayer-icon">{entry.icon}</span><b>{entry.name}</b><time>{formatPrayerTime(today[entry.key])}</time><i>{state === 'completed' ? 'DONE' : state === 'active' ? 'NOW' : state === 'next' ? 'NEXT' : ''}</i>
          </motion.div>
        })}</div>
      </section>
    </>}

    {activeTab === 'table' && <motion.section className="mobile-table-card mobile-table-page" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mobile-table-top"><span>MONTH TABLE</span><MonthPicker months={availableMonths} value={selectedMonth} onChange={value => { soundControls.blip(); setSelectedMonth(value) }} compact/></div>
      <div className="mobile-table-labels"><b>Day</b><span>Fajr</span><span>Dhuhr</span><span>Asr</span><span>Maghrib</span><span>Isha</span></div>
      <div className="mobile-table-scroll">{tableDays.map(day => <div key={day.date} className={day.date === today.date ? 'today-row' : ''}><b>{day.date.slice(3)}</b><span>{formatPrayerTime(day.fajr)}</span><span>{formatPrayerTime(day.dhuhr)}</span><span>{formatPrayerTime(day.asr)}</span><span>{formatPrayerTime(day.maghrib)}</span><span>{formatPrayerTime(day.isha)}</span></div>)}</div>
    </motion.section>}

    {activeTab === 'qibla' && qibla.isNativeAvailable && <motion.section className="qibla-page" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <div className="qibla-kicker"><span>TRUE NORTH LOCK</span><b>{qibla.state.sensorAccuracyText ?? 'SCANNING'}</b></div>
      <div className="qibla-dial">
        <div className="qibla-sweep"/>
        <div className="qibla-crosshair"><i/><i/></div>
        <div className="qibla-ticks">{Array.from({ length: 36 }, (_, index) => <i key={index} style={{ transform: `rotate(${index * 10}deg)` }}/>)}</div>
        <span className="qibla-north">N</span>
        <span className="qibla-cardinal east">E</span><span className="qibla-cardinal south">S</span><span className="qibla-cardinal west">W</span>
        <div className="qibla-needle" style={{ transform: `rotate(${qibla.state.arrowRotation ?? 0}deg)` }}>
          <b/><Compass size={30}/><em/>
        </div>
        <div className="qibla-core">
          <small>QIBLA</small>
          <strong>{Math.round(qibla.state.qiblaBearing ?? 0)}°</strong>
        </div>
      </div>
      <h2>{qibla.state.aligned ? 'Aligned to Qibla' : 'Turn until the arrow points up'}</h2>
      <p>{qibla.state.locationAccuracy != null ? `GPS +/- ${Math.round(qibla.state.locationAccuracy)}m` : 'Waiting for precise Android location'}</p>
      <p>{qibla.state.sensorAccuracyText ?? 'Waiting for compass'}{qibla.state.declination != null ? ` · Declination ${qibla.state.declination.toFixed(1)}°` : ''}</p>
      {qibla.state.error && <p className="qibla-error">{qibla.state.error}</p>}
      <div className="qibla-actions">
        <button className="mobile-primary" onClick={() => { soundControls.blip(); void qibla.requestPermissions() }}><MapPin size={16}/> Location</button>
        <button className="mobile-primary" onClick={() => { soundControls.blip(); void qibla.refresh() }}><RefreshCcw size={16}/> Refresh</button>
      </div>
      <div className="qibla-debug">
        <span>Heading {Math.round(qibla.state.heading ?? 0)}°</span>
        <span>Arrow {Math.round(qibla.state.arrowRotation ?? 0)}°</span>
        {qibla.state.latitude != null && <span>{qibla.state.latitude.toFixed(4)}, {qibla.state.longitude?.toFixed(4)}</span>}
      </div>
    </motion.section>}

    {activeTab === 'settings' && <motion.section className="mobile-settings-page" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <div className="settings-heading"><span>SETTINGS</span><strong>Theme and sound</strong></div>
      <label className="name-setting"><span>DISPLAY NAME</span><input value={userName} maxLength={22} onFocus={() => soundControls.blip()} onChange={event => updateUserName(event.target.value)} placeholder="Your name"/></label>
      <div className="theme-grid">{themeControls.themes.map(theme => <button key={theme.id} className={themeControls.theme === theme.id ? 'selected' : ''} onClick={() => { soundControls.blip(); themeControls.setTheme(theme.id) }}>
        <span>{theme.label}</span><i>{theme.colors.map(color => <b key={color} style={{ background: color }}/>)}</i>
      </button>)}</div>
      <div className="toggle-grid mobile-toggle-grid">
        <button className={soundControls.enabled ? 'selected' : ''} onClick={() => { soundControls.previewButtonSound(); soundControls.setEnabled(!soundControls.enabled) }}>{soundControls.enabled ? <Volume2 size={17}/> : <VolumeX size={17}/>} Button sounds</button>
        <button className={soundControls.prayerTransitionEnabled ? 'selected' : ''} onClick={() => { soundControls.previewPrayerTransitionSound(); soundControls.setPrayerTransitionEnabled(!soundControls.prayerTransitionEnabled) }}>{soundControls.prayerTransitionEnabled ? <Volume2 size={17}/> : <VolumeX size={17}/>} Prayer change sound</button>
      </div>
      <div className="sound-picker"><span>PRAYER CHANGE SOUND</span><strong>{soundControls.prayerTransitionFileName}</strong><div><button onClick={() => void soundControls.pickPrayerTransitionSound()}>Choose from files</button><button onClick={() => soundControls.previewPrayerTransitionSound()}>Preview</button></div></div>
    </motion.section>}

    <nav className={`mobile-nav ${navClass}`}>
      <button className={activeTab === 'today' ? 'selected' : ''} onClick={() => go('today')}><CalendarDays size={17}/><span>Today</span></button>
      <button className={activeTab === 'table' ? 'selected' : ''} onClick={() => go('table')}><ListChecks size={17}/><span>Table</span></button>
      {qibla.isNativeAvailable && <button className={activeTab === 'qibla' ? 'selected' : ''} onClick={() => go('qibla')}><Compass size={17}/><span>Qibla</span></button>}
      <button className={activeTab === 'settings' ? 'selected' : ''} onClick={() => go('settings')}><Settings size={17}/><span>Settings</span></button>
    </nav>
  </main>
}
