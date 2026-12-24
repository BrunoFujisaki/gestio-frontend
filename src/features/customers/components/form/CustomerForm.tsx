import { zodResolver } from '@hookform/resolvers/zod'
import { useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { customerFormMessages } from '@/features/customers/messages'
import {
  customerFormSchema,
  type CustomerFormInput,
  type CustomerFormValues,
} from '@/features/customers/schemas/customer-form-schema'
import { ApiError, getErrorMessages } from '@/shared/api/errors'
import { formatCpfInput, onlyCpfDigits } from '@/shared/lib/format-cpf'
import { Alert, AlertDescription } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import { Spinner } from '@/shared/ui/spinner'
import { Textarea } from '@/shared/ui/textarea'

const conflictStatus = 409
const inputClass = 'h-12 px-3.5 text-base md:text-base'

type CustomerFormProps = {
  defaultValues: CustomerFormInput
  submitLabel: string
  submittingLabel: string
  cpfHint?: string
  showCpfConflictOnField?: boolean
  onSubmit: (values: CustomerFormValues) => Promise<void>
}

function OptionalMark() {
  return <span className="font-normal text-muted-foreground">{customerFormMessages.optional}</span>
}

export function CustomerForm({
  defaultValues,
  submitLabel,
  submittingLabel,
  cpfHint,
  showCpfConflictOnField = false,
  onSubmit,
}: CustomerFormProps) {
  const id = useId()
  const messages = customerFormMessages
  const [serverErrors, setServerErrors] = useState<string[]>([])
  const form = useForm<CustomerFormInput, unknown, CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues,
  })
  const { isSubmitting } = form.formState

  const submit = async (values: CustomerFormValues) => {
    setServerErrors([])
    try {
      await onSubmit(values)
    } catch (error) {
      const errorMessages = getErrorMessages(error)
      if (showCpfConflictOnField && error instanceof ApiError && error.status === conflictStatus) {
        form.setError('cpf', { type: 'server', message: errorMessages[0] }, { shouldFocus: true })
        return
      }
      setServerErrors(errorMessages)
    }
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(submit)}>
      <FieldGroup className="gap-4">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${id}-name`}>{messages.nameLabel}</FieldLabel>
              <Input
                {...field}
                id={`${id}-name`}
                type="text"
                autoComplete="off"
                placeholder={messages.namePlaceholder}
                aria-invalid={fieldState.invalid}
                className={inputClass}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="cpf"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${id}-cpf`}>
                {messages.cpfLabel}
                <OptionalMark />
              </FieldLabel>
              <Input
                ref={field.ref}
                name={field.name}
                id={`${id}-cpf`}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder={messages.cpfPlaceholder}
                value={formatCpfInput(field.value)}
                onChange={(event) => field.onChange(onlyCpfDigits(event.target.value))}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                className={`${inputClass} tabular-nums`}
              />
              {fieldState.invalid ? (
                <FieldError errors={[fieldState.error]} />
              ) : (
                cpfHint && <FieldDescription>{cpfHint}</FieldDescription>
              )}
            </Field>
          )}
        />
        <Controller
          name="notes"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${id}-notes`}>
                {messages.notesLabel}
                <OptionalMark />
              </FieldLabel>
              <Textarea
                {...field}
                id={`${id}-notes`}
                placeholder={messages.notesPlaceholder}
                aria-invalid={fieldState.invalid}
                aria-describedby={`${id}-notes-count`}
                className="min-h-24 px-3.5 py-3 text-base md:text-base"
              />
              <div className="flex items-start justify-between gap-3">
                {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : <span />}
                <FieldDescription id={`${id}-notes-count`} className="shrink-0 tabular-nums">
                  {messages.notesCount(field.value.length)}
                </FieldDescription>
              </div>
            </Field>
          )}
        />
        {serverErrors.length > 0 && (
          <Alert variant="destructive">
            <AlertDescription className="text-destructive">
              {serverErrors.length === 1 ? (
                serverErrors[0]
              ) : (
                <ul className="ml-4 list-disc">
                  {serverErrors.map((message, index) => (
                    <li key={index}>{message}</li>
                  ))}
                </ul>
              )}
            </AlertDescription>
          </Alert>
        )}
        <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2 h-12 w-full text-base font-semibold">
          {isSubmitting && <Spinner aria-hidden="true" role="presentation" />}
          {isSubmitting ? submittingLabel : submitLabel}
        </Button>
      </FieldGroup>
    </form>
  )
}
