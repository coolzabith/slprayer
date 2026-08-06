import { useEffect, useMemo, useState } from 'react'

const MAKKAH = { lat: 21.422487, lon: 39.826206 }

type Coordinates = { lat: number; lon: number; accuracy?: number }

const toRad = (value: number) => value * Math.PI / 180
const toDeg = (value: number) => value * 180 / Math.PI
const normalize = (value: number) => (value + 360) % 360

export const qiblaBearing = ({ lat, lon }: Coordinates) => {
  const phi1 = toRad(lat)
  const phi2 = toRad(MAKKAH.lat)
  const deltaLon = toRad(MAKKAH.lon - lon)
  const y = Math.sin(deltaLon)
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLon)
  return normalize(toDeg(Math.atan2(y, x)))
}

export function useQibla() {
  const [coords, setCoords] = useState<Coordinates | null>(null)
  const [heading, setHeading] = useState<number | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Location unavailable')
      return
    }
    const watch = navigator.geolocation.watchPosition(
      position => {
        setCoords({ lat: position.coords.latitude, lon: position.coords.longitude, accuracy: position.coords.accuracy })
        setError('')
      },
      () => setError('Allow precise location for accurate Qibla'),
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 }
    )
    return () => navigator.geolocation.clearWatch(watch)
  }, [])

  useEffect(() => {
    const onOrientation = (event: DeviceOrientationEvent) => {
      const webkitHeading = (event as unknown as { webkitCompassHeading?: number }).webkitCompassHeading
      const nextHeading = typeof webkitHeading === 'number' ? webkitHeading : event.alpha == null ? null : normalize(360 - event.alpha)
      if (nextHeading != null) setHeading(nextHeading)
    }
    window.addEventListener('deviceorientationabsolute', onOrientation)
    window.addEventListener('deviceorientation', onOrientation)
    return () => {
      window.removeEventListener('deviceorientationabsolute', onOrientation)
      window.removeEventListener('deviceorientation', onOrientation)
    }
  }, [])

  const bearing = useMemo(() => coords ? qiblaBearing(coords) : 294.8, [coords])
  const direction = normalize(bearing - (heading ?? 0))
  const aligned = Math.min(direction, 360 - direction) <= 3
  const accuracyText = coords?.accuracy ? `GPS +/- ${Math.round(coords.accuracy)}m` : 'Using Colombo fallback until GPS locks'

  return { bearing, direction, heading, coords, error, aligned, accuracyText }
}
