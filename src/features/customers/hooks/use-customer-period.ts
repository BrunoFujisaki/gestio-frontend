import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { parseIsoDate, toIsoDate } from '@/shared/lib/format-date'
import { toPeriodParams } from '@/shared/lib/period'

const fromParam = 'de'
const toParam = 'ate'

export function useCustomerPeriod() {
  const [searchParams, setSearchParams] = useSearchParams()

  const from = parseIsoDate(searchParams.get(fromParam))
  const rawTo = parseIsoDate(searchParams.get(toParam))
  const to = from && rawTo && rawTo < from ? null : rawTo
  const fromKey = from ? toIsoDate(from) : ''
  const toKey = to ? toIsoDate(to) : ''

  const params = useMemo(() => toPeriodParams(parseIsoDate(fromKey), parseIsoDate(toKey)), [fromKey, toKey])

  const setDate = useCallback(
    (key: string, value: Date | null) => {
      setSearchParams((current) => {
        const next = new URLSearchParams(current)
        if (value) {
          next.set(key, toIsoDate(value))
        } else {
          next.delete(key)
        }
        return next
      })
    },
    [setSearchParams],
  )

  const clear = useCallback(() => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      next.delete(fromParam)
      next.delete(toParam)
      return next
    })
  }, [setSearchParams])

  return {
    from,
    to,
    params,
    key: `${fromKey}|${toKey}`,
    isActive: from !== null || to !== null,
    setFrom: (value: Date | null) => setDate(fromParam, value),
    setTo: (value: Date | null) => setDate(toParam, value),
    clear,
  }
}
