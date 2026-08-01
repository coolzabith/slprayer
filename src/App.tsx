import { useEffect, useState } from 'react'
import Background from './components/Background'
import MobileDashboard from './components/MobileDashboard'
import PrayerDashboard from './components/PrayerDashboard'

export default function App() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(timer) }, [])
  return <><Background/><PrayerDashboard now={now}/><MobileDashboard now={now}/></>
}
