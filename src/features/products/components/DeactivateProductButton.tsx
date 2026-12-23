import { useState } from 'react'
import { PackageX } from 'lucide-react'
import type { Product } from '@/features/products/api/list-products'
import { useDeactivateProduct } from '@/features/products/hooks/use-product-mutations'
import { productActionsMessages } from '@/features/products/messages'
import { getErrorMessages } from '@/shared/api/errors'
import { Alert, AlertDescription } from '@/shared/ui/alert'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/ui/alert-dialog'
import { Button } from '@/shared/ui/button'
import { Spinner } from '@/shared/ui/spinner'

type DeactivateProductButtonProps = {
  product: Product
  label: string
  showIcon?: boolean
  className?: string
}

export function DeactivateProductButton({ product, label, showIcon = false, className }: DeactivateProductButtonProps) {
  const [open, setOpen] = useState(false)
  const deactivate = useDeactivateProduct(product.id)
  const messages = productActionsMessages
  const errors = deactivate.isError ? getErrorMessages(deactivate.error) : []

  const handleOpenChange = (nextOpen: boolean) => {
    if (deactivate.isPending) {
      return
    }
    if (nextOpen) {
      deactivate.reset()
    }
    setOpen(nextOpen)
  }

  const confirm = () => {
    deactivate.mutate(undefined, { onSuccess: () => setOpen(false) })
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={className}
          aria-label={messages.actionLabel(label, product.name)}
        >
          {showIcon && <PackageX data-icon="inline-start" aria-hidden="true" />}
          {label}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="break-words">{messages.deactivateTitle(product.name)}</AlertDialogTitle>
          <AlertDialogDescription>{messages.deactivateDescription}</AlertDialogDescription>
        </AlertDialogHeader>
        {errors.length > 0 && (
          <Alert variant="destructive">
            <AlertDescription className="text-destructive">
              {errors.map((message, index) => (
                <p key={index}>{message}</p>
              ))}
            </AlertDescription>
          </Alert>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deactivate.isPending}>{messages.cancel}</AlertDialogCancel>
          <Button type="button" variant="destructive" disabled={deactivate.isPending} onClick={confirm}>
            {deactivate.isPending && <Spinner aria-hidden="true" role="presentation" />}
            {deactivate.isPending ? messages.deactivating : messages.deactivateConfirm}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
