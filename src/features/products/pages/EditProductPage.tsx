import type { ReactNode } from 'react'
import { RotateCw } from 'lucide-react'
import { useParams } from 'react-router'
import type { Product } from '@/features/products/api/list-products'
import { DeactivateProductButton } from '@/features/products/components/DeactivateProductButton'
import { EditProductForm } from '@/features/products/components/form/EditProductForm'
import { ReactivateProductButton } from '@/features/products/components/ReactivateProductButton'
import { useProduct } from '@/features/products/hooks/use-product'
import { productActionsMessages, productFormMessages } from '@/features/products/messages'
import { getErrorMessages, isNotFound } from '@/shared/api/errors'
import { FormPageLayout } from '@/shared/components/form/FormPageLayout'
import { useGoBack } from '@/shared/lib/hooks/use-go-back'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Separator } from '@/shared/ui/separator'
import { Skeleton } from '@/shared/ui/skeleton'

const productsPath = '/produtos'
const statusButtonClass = 'h-12 w-full text-base font-semibold'

function EditProductSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-4">
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-5 w-20" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="mt-2 h-12 w-full" />
    </div>
  )
}

type ProductStatusSectionProps = {
  product: Product
}

function ProductStatusSection({ product }: ProductStatusSectionProps) {
  return (
    <section aria-label={productFormMessages.statusSectionLabel} className="flex flex-col gap-3">
      <Separator className="my-2" />
      {product.isActive ? (
        <DeactivateProductButton
          product={product}
          label={productActionsMessages.deactivateProduct}
          showIcon
          className={statusButtonClass}
        />
      ) : (
        <>
          <p className="text-muted-foreground">{productFormMessages.inactiveNotice}</p>
          <ReactivateProductButton
            product={product}
            label={productActionsMessages.reactivateProduct}
            showIcon
            className={statusButtonClass}
          />
        </>
      )}
    </section>
  )
}

export function EditProductPage() {
  const { productId = '' } = useParams()
  const productQuery = useProduct(productId)
  const goBack = useGoBack(productsPath)
  const product = productQuery.data
  const messages = productFormMessages

  let content: ReactNode
  if (productQuery.isError) {
    const notFound = isNotFound(productQuery.error)
    content = (
      <Alert variant="destructive">
        <AlertTitle>{notFound ? messages.notFoundTitle : messages.loadErrorTitle}</AlertTitle>
        <AlertDescription>
          {notFound ? (
            <p>{messages.notFoundDescription}</p>
          ) : (
            <>
              {getErrorMessages(productQuery.error).map((message) => (
                <p key={message}>{message}</p>
              ))}
              <Button
                variant="outline"
                className="mt-3"
                onClick={() => void productQuery.refetch()}
                disabled={productQuery.isRefetching}
              >
                <RotateCw data-icon="inline-start" aria-hidden="true" />
                {messages.retry}
              </Button>
            </>
          )}
        </AlertDescription>
      </Alert>
    )
  } else if (!product) {
    content = <EditProductSkeleton />
  } else {
    content = (
      <div className="flex flex-col gap-4">
        <EditProductForm product={product} onSaved={goBack} />
        <ProductStatusSection product={product} />
      </div>
    )
  }

  return (
    <FormPageLayout title={messages.editTitle} onBack={goBack}>
      {content}
    </FormPageLayout>
  )
}
