import { useCallback, useEffect, useRef, useState } from 'react'

const SOUND_KEY = 'slprayer:futuristic-sounds'
const PRAYER_TRANSITION_SOUND_KEY = 'slprayer:prayer-transition-sound'

type NativeSoundBridge = {
  getPrayerTransitionSound?: () => Promise<{ enabled: boolean; fileName?: string }>
  setPrayerTransitionSound?: (options: { enabled: boolean }) => Promise<{ enabled: boolean }>
  pickPrayerTransitionSound?: () => Promise<{ fileName: string }>
  previewPrayerTransitionSound?: () => Promise<void>
}

const nativeSoundBridge = () => (window as typeof window & {
  Capacitor?: { Plugins?: { NativeQibla?: NativeSoundBridge } }
}).Capacitor?.Plugins?.NativeQibla

const readStoredBool = (key: string, fallback: boolean) => {
  if (typeof window === 'undefined') return fallback
  const stored = window.localStorage.getItem(key)
  return stored == null ? fallback : stored === 'true'
}

export function useFuturisticSound() {
  const audioRef = useRef<AudioContext | null>(null)
  const [enabled, setEnabledState] = useState(() => readStoredBool(SOUND_KEY, true))
  const [prayerTransitionEnabled, setPrayerTransitionEnabledState] = useState(() => readStoredBool(PRAYER_TRANSITION_SOUND_KEY, true))
  const [prayerTransitionFileName, setPrayerTransitionFileName] = useState('Default futuristic tone')

  useEffect(() => {
    const plugin = nativeSoundBridge()
    if (!plugin?.getPrayerTransitionSound) return
    void plugin.getPrayerTransitionSound().then(({ enabled, fileName }) => {
      window.localStorage.setItem(PRAYER_TRANSITION_SOUND_KEY, String(enabled))
      setPrayerTransitionEnabledState(enabled)
      setPrayerTransitionFileName(fileName || 'Default futuristic tone')
    })
  }, [])

  const context = useCallback(() => {
    const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return null
    audioRef.current ??= new AudioCtor()
    return audioRef.current
  }, [])

  const play = useCallback((variant: 'tap' | 'orbit' = 'tap') => {
    const ctx = context()
    if (!ctx) return
    void ctx.resume()
    const now = ctx.currentTime
    const gain = ctx.createGain()
    const osc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    osc.type = variant === 'orbit' ? 'sine' : 'triangle'
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(variant === 'orbit' ? 1800 : 2400, now)
    osc.frequency.setValueAtTime(variant === 'orbit' ? 196 : 660, now)
    osc.frequency.exponentialRampToValueAtTime(variant === 'orbit' ? 392 : 1320, now + 0.12)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(variant === 'orbit' ? 0.055 : 0.04, now + 0.018)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (variant === 'orbit' ? 0.42 : 0.16))
    osc.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + (variant === 'orbit' ? 0.45 : 0.18))
  }, [context])

  const blip = useCallback((variant: 'tap' | 'orbit' = 'tap') => {
    if (!enabled) return
    play(variant)
  }, [enabled, play])

  const setEnabled = (value: boolean) => {
    window.localStorage.setItem(SOUND_KEY, String(value))
    setEnabledState(value)
  }

  const setPrayerTransitionEnabled = (value: boolean) => {
    window.localStorage.setItem(PRAYER_TRANSITION_SOUND_KEY, String(value))
    setPrayerTransitionEnabledState(value)
    void nativeSoundBridge()?.setPrayerTransitionSound?.({ enabled: value })
  }

  const previewButtonSound = () => play('tap')
  const previewPrayerTransitionSound = () => {
    const nativePreview = nativeSoundBridge()?.previewPrayerTransitionSound
    if (nativePreview) {
      void nativePreview()
      return
    }
    play('tap')
    window.setTimeout(() => play('orbit'), 105)
  }

  const pickPrayerTransitionSound = async () => {
    const picker = nativeSoundBridge()?.pickPrayerTransitionSound
    if (!picker) return
    try {
      const { fileName } = await picker()
      setPrayerTransitionFileName(fileName)
    } catch {
      // Closing the Android picker without selecting a file leaves the current sound unchanged.
    }
  }

  return {
    enabled, setEnabled,
    prayerTransitionEnabled, setPrayerTransitionEnabled,
    prayerTransitionFileName, pickPrayerTransitionSound,
    previewButtonSound, previewPrayerTransitionSound, blip,
  }
}
