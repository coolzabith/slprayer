import { useCallback, useEffect, useRef, useState } from 'react'

const SOUND_KEY = 'slprayer:futuristic-sounds'
const ORBIT_SOUND_KEY = 'slprayer:orbit-sound'

const readStoredBool = (key: string, fallback: boolean) => {
  if (typeof window === 'undefined') return fallback
  const stored = window.localStorage.getItem(key)
  return stored == null ? fallback : stored === 'true'
}

export function useFuturisticSound() {
  const audioRef = useRef<AudioContext | null>(null)
  const [enabled, setEnabledState] = useState(() => readStoredBool(SOUND_KEY, true))
  const [orbitEnabled, setOrbitEnabledState] = useState(() => readStoredBool(ORBIT_SOUND_KEY, false))

  const context = useCallback(() => {
    const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return null
    audioRef.current ??= new AudioCtor()
    return audioRef.current
  }, [])

  const blip = useCallback((variant: 'tap' | 'orbit' = 'tap') => {
    if (!enabled && variant === 'tap') return
    if (!orbitEnabled && variant === 'orbit') return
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
  }, [context, enabled, orbitEnabled])

  useEffect(() => {
    if (!orbitEnabled) return
    blip('orbit')
    const timer = window.setInterval(() => blip('orbit'), 8500)
    return () => window.clearInterval(timer)
  }, [blip, orbitEnabled])

  const setEnabled = (value: boolean) => {
    window.localStorage.setItem(SOUND_KEY, String(value))
    setEnabledState(value)
  }

  const setOrbitEnabled = (value: boolean) => {
    window.localStorage.setItem(ORBIT_SOUND_KEY, String(value))
    setOrbitEnabledState(value)
  }

  return { enabled, setEnabled, orbitEnabled, setOrbitEnabled, blip }
}
