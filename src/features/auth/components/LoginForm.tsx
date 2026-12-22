import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { PasswordInput } from '@/features/auth/components/PasswordInput'
import { useLogin } from '@/features/auth/hooks/use-login'
import { authMessages } from '@/features/auth/messages'
import { loginSchema, type LoginInput, type LoginValues } from '@/features/auth/schemas/login-schema'
import { getErrorMessages } from '@/shared/api/errors'
import { Alert, AlertDescription } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import { Spinner } from '@/shared/ui/spinner'

const emailInputId = 'login-email'
const passwordInputId = 'login-password'

export function LoginForm() {
  const loginMutation = useLogin()
  const form = useForm<LoginInput, unknown, LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = (values: LoginValues) => {
    if (loginMutation.isPending) {
      return
    }

    loginMutation.mutate(values, {
      onError: () => {
        form.setValue('password', '')
        form.setFocus('password')
      },
    })
  }

  const serverErrors = loginMutation.isError ? getErrorMessages(loginMutation.error) : []

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup className="gap-4">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={emailInputId}>{authMessages.emailLabel}</FieldLabel>
              <Input
                {...field}
                id={emailInputId}
                type="email"
                inputMode="email"
                autoComplete="username"
                placeholder={authMessages.emailPlaceholder}
                aria-invalid={fieldState.invalid}
                className="h-12 px-3.5 text-base md:text-base"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={passwordInputId}>{authMessages.passwordLabel}</FieldLabel>
              <PasswordInput
                {...field}
                id={passwordInputId}
                aria-invalid={fieldState.invalid}
                className="h-12 [&_input]:px-3.5 [&_input]:text-base"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
        <Button
          type="submit"
          size="lg"
          disabled={loginMutation.isPending}
          className="mt-2 h-12 w-full text-base font-semibold"
        >
          {loginMutation.isPending && <Spinner aria-hidden="true" role="presentation" />}
          {loginMutation.isPending ? authMessages.submitting : authMessages.submit}
        </Button>
      </FieldGroup>
    </form>
  )
}
