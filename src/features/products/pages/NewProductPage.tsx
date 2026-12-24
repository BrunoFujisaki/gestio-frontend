import { CreateProductForm } from '@/features/products/components/form/CreateProductForm'
import { productFormMessages } from '@/features/products/messages'
import { FormPageLayout } from '@/shared/components/form/FormPageLayout'
import { useGoBack } from '@/shared/lib/hooks/use-go-back'

const productsPath = '/produtos'

export function NewProductPage() {
  const goBack = useGoBack(productsPath)

  return (
    <FormPageLayout title={productFormMessages.newTitle} onBack={goBack}>
      <CreateProductForm onCreated={goBack} />
    </FormPageLayout>
  )
}
