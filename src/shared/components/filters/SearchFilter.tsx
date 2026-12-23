import { Search } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/shared/lib/utils'
import { Field, FieldDescription, FieldLabel } from '@/shared/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/shared/ui/input-group'

type SearchFilterProps = {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  hint?: string
  maxLength?: number
  className?: string
}

export function SearchFilter({ label, placeholder, value, onChange, hint, maxLength, className }: SearchFilterProps) {
  const id = useId()
  const hintId = `${id}-hint`

  return (
    <Field className={cn('md:min-w-64 md:flex-1', className)}>
      <FieldLabel htmlFor={id} className="sr-only">
        {label}
      </FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          type="search"
          autoComplete="off"
          maxLength={maxLength}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hint ? hintId : undefined}
        />
      </InputGroup>
      {hint && <FieldDescription id={hintId}>{hint}</FieldDescription>}
    </Field>
  )
}
