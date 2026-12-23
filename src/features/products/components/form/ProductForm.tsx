import { zodResolver } from '@hookform/resolvers/zod'
import { useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { productFormMessages } from '@/features/products/messages'
import {
  productFormSchema,
  type ProductFormInput,
  type ProductFormValues,
} from '@/features/products/schemas/product-form-schema'
import { getErrorMessages } from '@/shared/api/errors'
import { formatMoneyInput, onlyMoneyDigits } from '@/shared/lib/money-input'
import { Alert, AlertDescription } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/shared/ui/input-group'
import { Spinner } from '@/shared/ui/spinner'
import { Textarea } from '@/shared/ui/textarea'

const inputClass = 'h-12 px-3.5 text-base md:text-base'

type ProductFormProps = {
  defaultValues: ProductFormInput
  submitLabel: string
  submittingLabel: string
  priceHint?: string
  onSubmit: (values: ProductFormValues) => Promise<void>
}

function OptionalMark() {
  return <span className="font-normal text-muted-foreground">{productFormMessages.optional}</span>
}

export function ProductForm({ defaultValues, submitLabel, submittingLabel, priceHint, onSubmit }: ProductFormProps) {
  const id = useId()
  const messages = productFormMessages
  const [serverErrors, setServerErrors] = useState<string[]>([])
  const form = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues,
  })
  const { isSubmitting } = form.formState

  const submit = async (values: ProductFormValues) => {
    setServerErrors([])
    try {
      await onSubmit(values)
    } catch (error) {
      setServerErrors(getErrorMessages(error))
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
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${id}-description`}>
                {messages.descriptionLabel}
                <OptionalMark />
              </FieldLabel>
              <Textarea
                {...field}
                id={`${id}-description`}
                placeholder={messages.descriptionPlaceholder}
                aria-invalid={fieldState.invalid}
                aria-describedby={`${id}-description-count`}
                className="min-h-24 px-3.5 py-3 text-base md:text-base"
              />
              <div className="flex items-start justify-between gap-3">
                {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : <span />}
                <FieldDescription id={`${id}-description-count`} className="shrink-0 tabular-nums">
                  {messages.descriptionCount(field.value.length)}
                </FieldDescription>
              </div>
            </Field>
          )}
        />
        <Controller
          name="price"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${id}-price`}>{messages.priceLabel}</FieldLabel>
              <InputGroup className="h-12">
                <InputGroupAddon>
                  <InputGroupText className="text-base">{messages.currencySymbol}</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput
                  ref={field.ref}
                  name={field.name}
                  id={`${id}-price`}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder={messages.pricePlaceholder}
                  value={formatMoneyInput(field.value)}
                  onChange={(event) => field.onChange(onlyMoneyDigits(event.target.value))}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                  className="text-base tabular-nums md:text-base"
                />
              </InputGroup>
              {fieldState.invalid ? (
                <FieldError errors={[fieldState.error]} />
              ) : (
                priceHint && <FieldDescription>{priceHint}</FieldDescription>
              )}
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
