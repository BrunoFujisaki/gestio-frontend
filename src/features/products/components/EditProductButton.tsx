import { useState } from 'react'
import type { Product } from '@/features/products/api/list-products'
import { EditProductForm } from '@/features/products/components/form/EditProductForm'
import { productActionsMessages, productFormMessages } from '@/features/products/messages'
import { FormDialog } from '@/shared/components/form/FormDialog'
import { Button } from '@/shared/ui/button'

type EditProductButtonProps = {
  product: Product
}

export function EditProductButton({ product }: EditProductButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      title={productFormMessages.editTitle}
      description={productFormMessages.dialogDescription}
      trigger={
        <Button type="button" variant="outline" aria-label={productActionsMessages.actionLabel(productActionsMessages.edit, product.name)}>
          {productActionsMessages.edit}
        </Button>
      }
    >
      <EditProductForm product={product} onSaved={() => setOpen(false)} />
    </FormDialog>
  )
}
