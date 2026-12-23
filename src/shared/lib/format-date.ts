const dateFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' })
const timeFormatter = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'short' })
const monthYearFormatter = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })
const isoDatePattern = /^(\d{4})-(\d{2})-(\d{2})$/

function toDate(value: string | Date): Date {
  return typeof value === 'string' ? new Date(value) : value
}

export function formatDate(value: string | Date): string {
  return dateFormatter.format(toDate(value))
}

export function formatTime(value: string | Date): string {
  return timeFormatter.format(toDate(value))
}

export function formatMonthYear(value: string | Date): string {
  return monthYearFormatter.format(toDate(value))
}

export function toIsoDate(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseIsoDate(text: string | null): Date | null {
  const match = text ? isoDatePattern.exec(text) : null
  if (!match) {
    return null
  }

  const [, year, month, day] = match
  const date = new Date(Number(year), Number(month) - 1, Number(day))
  return toIsoDate(date) === text ? date : null
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}
