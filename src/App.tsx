import Background from './components/Background'
import MobileDashboard from './components/MobileDashboard'
import PrayerDashboard from './components/PrayerDashboard'
import { useFuturisticSound } from './hooks/useFuturisticSound'
import { useIsMobile } from './hooks/useMediaQuery'
import { useLiveClock } from './hooks/useLiveClock'
import { useThemeVariant } from './hooks/useThemeVariant'

export default function App() {
  const now = useLiveClock()
  const isMobile = useIsMobile()
  const themeControls = useThemeVariant()
  const soundControls = useFuturisticSound()
  return <><Background/>{isMobile
    ? <MobileDashboard now={now} themeControls={themeControls} soundControls={soundControls}/>
    : <PrayerDashboard now={now} themeControls={themeControls} soundControls={soundControls}/>
  }</>
}
