import { useId } from 'react'
import { DatePickerButton } from '@/shared/components/filters/DatePickerButton'
import { filterMessages } from '@/shared/components/filters/messages'
import { cn } from '@/shared/lib/utils'

type DateRangeFilterProps = {
  label: string
  from: Date | null
  to: Date | null
  onFromChange: (value: Date | null) => void
  onToChange: (value: Date | null) => void
  className?: string
}

export function DateRangeFilter({ label, from, to, onFromChange, onToChange, className }: DateRangeFilterProps) {
  const labelId = useId()

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span id={labelId} className="text-sm font-medium">
        {label}
      </span>
      <div role="group" aria-labelledby={labelId} className="grid grid-cols-2 gap-2 md:flex">
        <DatePickerButton
          label={filterMessages.fromLabel}
          value={from}
          onChange={onFromChange}
          disabled={to ? { after: to } : undefined}
        />
        <DatePickerButton
          label={filterMessages.toLabel}
          value={to}
          onChange={onToChange}
          disabled={from ? { before: from } : undefined}
        />
      </div>
    </div>
  )
}
