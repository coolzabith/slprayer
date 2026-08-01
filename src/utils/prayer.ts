export type PrayerName = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha'
export type PrayerKey = Lowercase<PrayerName>

export type DaySchedule = { date: string; fajr: string; sunrise: string; dhuhr: string; asr: string; maghrib: string; isha: string }

export const prayers: { key: PrayerKey; name: PrayerName; icon: string }[] = [
  { key: 'fajr', name: 'Fajr', icon: '☾' },
  { key: 'dhuhr', name: 'Dhuhr', icon: '☀' },
  { key: 'asr', name: 'Asr', icon: '◒' },
  { key: 'maghrib', name: 'Maghrib', icon: '◐' },
  { key: 'isha', name: 'Isha', icon: '✦' },
]

export const parsePrayerTime = (date: Date, time: string) => {
  const [hours, minutes] = time.split(':').map(Number)
  const result = new Date(date)
  result.setHours(hours, minutes, 0, 0)
  return result
}

export const formatPrayerTime = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hours = h % 12 || 12
  return `${hours}:${String(m).padStart(2, '0')} ${suffix}`
}

export const remaining = (target: Date, now: Date) => {
  const seconds = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000))
  return [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
}
