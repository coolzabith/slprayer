import { useEffect, useState } from 'react'
import Background from './components/Background'
import MobileDashboard from './components/MobileDashboard'
import PrayerDashboard from './components/PrayerDashboard'
import { useFuturisticSound } from './hooks/useFuturisticSound'
import { useThemeVariant } from './hooks/useThemeVariant'

export default function App() {
  const [now, setNow] = useState(() => new Date())
  const themeControls = useThemeVariant()
  const soundControls = useFuturisticSound()
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(timer) }, [])
  return <><Background/><PrayerDashboard now={now} themeControls={themeControls} soundControls={soundControls}/><MobileDashboard now={now} themeControls={themeControls} soundControls={soundControls}/></>
}
