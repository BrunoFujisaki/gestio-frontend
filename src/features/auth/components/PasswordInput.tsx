import { useState, type ComponentProps } from 'react'
import { authMessages } from '@/features/auth/messages'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/shared/ui/input-group'

type PasswordInputProps = Omit<ComponentProps<'input'>, 'type' | 'autoComplete'> & {
  id: string
}

export function PasswordInput({ id, className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <InputGroup className={className}>
      <InputGroupInput
        id={id}
        type={visible ? 'text' : 'password'}
        autoComplete="current-password"
        {...props}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          aria-controls={id}
          className="text-link hover:text-link"
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? authMessages.hidePassword : authMessages.showPassword}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
