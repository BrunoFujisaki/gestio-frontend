import { ProductForm } from '@/features/products/components/form/ProductForm'
import { useCreateProduct } from '@/features/products/hooks/use-product-mutations'
import { productFormMessages } from '@/features/products/messages'
import type { ProductFormInput, ProductFormValues } from '@/features/products/schemas/product-form-schema'

const emptyValues: ProductFormInput = { name: '', description: '', price: '' }

type CreateProductFormProps = {
  onCreated: () => void
}

export function CreateProductForm({ onCreated }: CreateProductFormProps) {
  const createProduct = useCreateProduct()

  const handleSubmit = async (values: ProductFormValues) => {
    await createProduct.mutateAsync(values)
    onCreated()
  }

  return (
    <ProductForm
      defaultValues={emptyValues}
      submitLabel={productFormMessages.create}
      submittingLabel={productFormMessages.creating}
      onSubmit={handleSubmit}
    />
  )
}
