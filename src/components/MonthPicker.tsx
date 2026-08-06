import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { availableMonths } from '../hooks/usePrayerTimes'

type MonthOption = typeof availableMonths[number]

type Props = {
  months: MonthOption[]
  value: string
  onChange: (value: string) => void
  compact?: boolean
}

export default function MonthPicker({ months, value, onChange, compact = false }: Props) {
  const [open, setOpen] = useState(false)
  const selected = months.find(month => month.value === value) ?? months[0]
  const [monthName, year] = selected.label.split(' ')

  const choose = (month: MonthOption) => {
    onChange(month.value)
    setOpen(false)
  }

  return <div className={`month-picker ${compact ? 'compact' : ''}`}>
    <button className="month-picker-trigger" onClick={() => setOpen(current => !current)} aria-expanded={open}>
      <span>MONTH</span>
      <strong>{monthName}<small>{year}</small></strong>
      <ChevronDown size={16}/>
    </button>
    <AnimatePresence>
      {open && <motion.div className="month-picker-menu" initial={{ opacity: 0, y: -8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} transition={{ duration: .16 }}>
        {months.map(month => {
          const [name, optionYear] = month.label.split(' ')
          return <button key={month.value} className={month.value === value ? 'selected' : ''} onClick={() => choose(month)}>
            <i/>
            <span>{name}</span>
            <small>{optionYear}</small>
          </button>
        })}
      </motion.div>}
    </AnimatePresence>
  </div>
}
