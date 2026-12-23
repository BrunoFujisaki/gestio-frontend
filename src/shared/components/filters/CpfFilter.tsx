import { IdCard } from 'lucide-react'
import { useId } from 'react'
import { formatCpfInput, onlyCpfDigits } from '@/shared/lib/format-cpf'
import { cn } from '@/shared/lib/utils'
import { Field, FieldError, FieldLabel } from '@/shared/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/shared/ui/input-group'

type CpfFilterProps = {
  label: string
  placeholder: string
  value: string
  onChange: (digits: string) => void
  errors?: string[]
  className?: string
}

export function CpfFilter({ label, placeholder, value, onChange, errors = [], className }: CpfFilterProps) {
  const id = useId()
  const invalid = errors.length > 0

  return (
    <Field className={cn('md:w-52', className)} data-invalid={invalid || undefined}>
      <FieldLabel htmlFor={id} className="sr-only">
        {label}
      </FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <IdCard aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholder}
          value={formatCpfInput(value)}
          onChange={(event) => onChange(onlyCpfDigits(event.target.value))}
          aria-invalid={invalid || undefined}
        />
      </InputGroup>
      {invalid && <FieldError errors={errors.map((message) => ({ message }))} />}
    </Field>
  )
}
