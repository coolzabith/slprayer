import { format } from 'date-fns'

export const dateKey = (date: Date) => format(date, 'MM-dd')
export const clockTime = (date: Date) => format(date, 'hh:mm:ss a')
export const friendlyDate = (date: Date) => format(date, 'EEEE, d MMMM')
