import { CalendarDays } from 'lucide-react'
import { useState } from 'react'
import type { Matcher } from 'react-day-picker'
import { ptBR } from 'react-day-picker/locale'
import { filterMessages } from '@/shared/components/filters/messages'
import { formatDate } from '@/shared/lib/format-date'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Calendar } from '@/shared/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'

type DatePickerButtonProps = {
  label: string
  value: Date | null
  onChange: (value: Date | null) => void
  disabled?: Matcher
  className?: string
}

export function DatePickerButton({ label, value, onChange, disabled, className }: DatePickerButtonProps) {
  const [open, setOpen] = useState(false)
  const formatted = value ? formatDate(value) : null

  const select = (date: Date | null) => {
    onChange(date)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn('justify-start font-normal', className)}
          aria-label={`${label}: ${formatted ?? filterMessages.anyDate}`}
        >
          <CalendarDays data-icon="inline-start" aria-hidden="true" />
          <span className={cn(!formatted && 'text-muted-foreground')}>{label}</span>
          {formatted && <span className="tabular-nums">{formatted}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          locale={ptBR}
          selected={value ?? undefined}
          defaultMonth={value ?? undefined}
          onSelect={(date) => select(date ?? null)}
          disabled={disabled}
          autoFocus
        />
        {value && (
          <div className="border-t p-2">
            <Button variant="ghost" size="sm" className="w-full" onClick={() => select(null)}>
              {filterMessages.clearDate}
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
