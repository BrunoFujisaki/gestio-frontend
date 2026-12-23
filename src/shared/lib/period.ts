import { addDays, toIsoDate } from '@/shared/lib/format-date'

export type PeriodParams = {
  from?: string
  to?: string
}

const startOfDay = 'T00:00:00'

export function toPeriodParams(from: Date | null, to: Date | null): PeriodParams {
  return {
    from: from ? `${toIsoDate(from)}${startOfDay}` : undefined,
    to: to ? `${toIsoDate(addDays(to, 1))}${startOfDay}` : undefined,
  }
}
