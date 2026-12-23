import type { Product } from '@/features/products/api/list-products'
import { ProductForm } from '@/features/products/components/form/ProductForm'
import { useUpdateProduct } from '@/features/products/hooks/use-product-mutations'
import { productFormMessages } from '@/features/products/messages'
import type { ProductFormValues } from '@/features/products/schemas/product-form-schema'
import { amountToMoneyDigits } from '@/shared/lib/money-input'

type EditProductFormProps = {
  product: Product
  onSaved: () => void
}

export function EditProductForm({ product, onSaved }: EditProductFormProps) {
  const updateProduct = useUpdateProduct(product.id)

  const handleSubmit = async (values: ProductFormValues) => {
    await updateProduct.mutateAsync(values)
    onSaved()
  }

  return (
    <ProductForm
      defaultValues={{
        name: product.name,
        description: product.description ?? '',
        price: amountToMoneyDigits(product.price),
      }}
      submitLabel={productFormMessages.save}
      submittingLabel={productFormMessages.saving}
      priceHint={productFormMessages.priceChangeHint}
      onSubmit={handleSubmit}
    />
  )
}
