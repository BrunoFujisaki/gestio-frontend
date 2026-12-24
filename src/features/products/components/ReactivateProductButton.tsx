import { PackageCheck } from 'lucide-react'
import type { Product } from '@/features/products/api/list-products'
import { useActivateProduct } from '@/features/products/hooks/use-product-mutations'
import { productActionsMessages } from '@/features/products/messages'
import { getErrorMessages } from '@/shared/api/errors'
import { Button } from '@/shared/ui/button'
import { Spinner } from '@/shared/ui/spinner'

type ReactivateProductButtonProps = {
  product: Product
  label: string
  showIcon?: boolean
  className?: string
}

export function ReactivateProductButton({ product, label, showIcon = false, className }: ReactivateProductButtonProps) {
  const activate = useActivateProduct(product.id)
  const messages = productActionsMessages
  const errors = activate.isError ? getErrorMessages(activate.error) : []

  return (
    <div className="flex flex-col items-stretch gap-2">
      <Button
        type="button"
        variant="outline"
        className={className}
        disabled={activate.isPending}
        aria-label={activate.isPending ? undefined : messages.actionLabel(label, product.name)}
        onClick={() => activate.mutate()}
      >
        {activate.isPending && <Spinner aria-hidden="true" role="presentation" />}
        {!activate.isPending && showIcon && <PackageCheck data-icon="inline-start" aria-hidden="true" />}
        {activate.isPending ? messages.reactivating : label}
      </Button>
      {errors.length > 0 && (
        <p role="alert" className="text-sm text-destructive">
          {errors.join(' ')}
        </p>
      )}
    </div>
  )
}
