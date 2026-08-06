import { useEffect, useMemo, useState } from 'react'

type ListenerHandle = { remove: () => Promise<void> | void }

type NativeQiblaPlugin = {
  isAvailable: () => Promise<{ available: boolean; sensor?: string }>
  requestLocationPermission: () => Promise<{ location: string }>
  start: () => Promise<QiblaState>
  stop: () => Promise<void>
  refreshLocation: () => Promise<QiblaState>
  addListener: (eventName: 'qiblaUpdate', callback: (state: QiblaState) => void) => Promise<ListenerHandle> | ListenerHandle
}

type CapacitorBridge = {
  isNativePlatform?: () => boolean
  getPlatform?: () => string
  Plugins?: { NativeQibla?: NativeQiblaPlugin }
}

declare global {
  interface Window {
    Capacitor?: CapacitorBridge
  }
}

export type QiblaState = {
  available?: boolean
  listening?: boolean
  qiblaBearing?: number
  heading?: number
  arrowRotation?: number
  declination?: number
  sensorAccuracy?: number
  sensorAccuracyText?: string
  aligned?: boolean
  sensor?: string
  latitude?: number
  longitude?: number
  locationAccuracy?: number
  locationAgeMs?: number
  error?: string
}

const fallbackState: QiblaState = {
  available: false,
  listening: false,
  sensorAccuracyText: 'Native Android only',
  error: 'Qibla is available in the Android app',
}

export function useNativeQibla(active: boolean) {
  const plugin = useMemo(() => {
    const capacitor = window.Capacitor
    const isAndroid = capacitor?.getPlatform?.() === 'android' || (capacitor?.isNativePlatform?.() && capacitor?.getPlatform?.() !== 'web')
    return isAndroid ? capacitor?.Plugins?.NativeQibla : undefined
  }, [])
  const [isNativeAvailable, setIsNativeAvailable] = useState(() => Boolean(plugin))
  const [state, setState] = useState<QiblaState>(() => plugin ? { available: true, sensorAccuracyText: 'Waiting for compass' } : fallbackState)

  useEffect(() => {
    if (!plugin) return
    let cancelled = false
    plugin.isAvailable().then(result => {
      if (cancelled) return
      setIsNativeAvailable(true)
      setState(current => ({ ...current, ...result }))
    }).catch(() => {
      if (cancelled) return
      setIsNativeAvailable(false)
      setState(fallbackState)
    })
    return () => { cancelled = true }
  }, [plugin])

  useEffect(() => {
    if (!plugin || !active) return
    let listener: ListenerHandle | undefined
    let cancelled = false

    Promise.resolve(plugin.addListener('qiblaUpdate', next => setState(current => ({ ...current, ...next })))).then(handle => {
      listener = handle
    })
    plugin.start().then(next => {
      if (!cancelled) setState(current => ({ ...current, ...next }))
    }).catch(error => {
      if (!cancelled) setState(current => ({ ...current, error: error?.message ?? 'Unable to start native Qibla' }))
    })

    return () => {
      cancelled = true
      void listener?.remove()
      void plugin.stop()
    }
  }, [active, plugin])

  const refresh = async () => {
    if (!plugin) return
    try {
      const next = await plugin.refreshLocation()
      setState(current => ({ ...current, ...next }))
    } catch (error) {
      setState(current => ({ ...current, error: error instanceof Error ? error.message : 'Unable to refresh location' }))
    }
  }

  const requestPermissions = async () => {
    if (!plugin) return
    await plugin.requestLocationPermission()
    await refresh()
  }

  return { isNativeAvailable, state, refresh, requestPermissions }
}
