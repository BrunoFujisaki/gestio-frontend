import { useId } from 'react'
import { cn } from '@/shared/lib/utils'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'

export type ToggleFilterOption<T extends string> = {
  value: T
  label: string
}

type ToggleFilterProps<T extends string> = {
  label: string
  options: ToggleFilterOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
}

export function ToggleFilter<T extends string>({ label, options, value, onChange, className }: ToggleFilterProps<T>) {
  const labelId = useId()

  const handleChange = (next: string) => {
    const option = options.find((item) => item.value === next)
    if (option) {
      onChange(option.value)
    }
  }

  return (
    <div className={cn('flex min-w-0 flex-col gap-2', className)}>
      <span id={labelId} className="text-sm font-medium">
        {label}
      </span>
      <div className="overflow-x-auto">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          aria-labelledby={labelId}
          value={value}
          onValueChange={handleChange}
        >
          {options.map((option) => (
            <ToggleGroupItem key={option.value} value={option.value} className="px-3">
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  )
}
