import { useMemo } from 'react'
import august from '../data/august.json'
import september from '../data/september.json'
import october from '../data/october.json'
import november from '../data/november.json'
import december from '../data/december.json'
import january from '../data/january.json'
import february from '../data/february.json'
import march from '../data/march.json'
import april from '../data/april.json'
import may from '../data/may.json'
import june from '../data/june.json'
import july from '../data/july.json'
import { dateKey } from '../utils/date'
import { parsePrayerTime, prayers, type DaySchedule, type PrayerName } from '../utils/prayer'

const schedules: DaySchedule[] = [
  ...august, ...september, ...october, ...november, ...december,
  ...january, ...february, ...march, ...april, ...may, ...june, ...july,
]

export function usePrayerTimes(now: Date) {
  return useMemo(() => {
    const today = schedules.find(day => day.date === dateKey(now)) ?? schedules[0]
    const entries = prayers.map(prayer => ({ ...prayer, time: parsePrayerTime(now, today[prayer.key]) }))
    const nextIndex = entries.findIndex(entry => entry.time > now)
    const currentIndex = nextIndex === -1 ? entries.length - 1 : Math.max(0, nextIndex - 1)
    const next = nextIndex === -1 ? { ...entries[0], time: parsePrayerTime(new Date(now.getTime() + 86400000), today.fajr) } : entries[nextIndex]
    return { today, entries, current: entries[currentIndex], next, currentIndex, nextIndex, status: (name: PrayerName) => {
      const index = entries.findIndex(entry => entry.name === name)
      if (index === currentIndex) return 'active'
      if (index < currentIndex) return 'completed'
      if (index === nextIndex) return 'next'
      return 'upcoming'
    } }
  }, [now])
}
