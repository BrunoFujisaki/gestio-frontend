import { useState } from 'react'
import { PackagePlus } from 'lucide-react'
import { Link } from 'react-router'
import { CreateProductForm } from '@/features/products/components/form/CreateProductForm'
import { productFormMessages, productsMessages } from '@/features/products/messages'
import { FormDialog } from '@/shared/components/form/FormDialog'
import { useIsMobile } from '@/shared/lib/hooks/use-mobile'
import { Button } from '@/shared/ui/button'

const newProductPath = '/produtos/novo'

export function NewProductButton() {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const content = (
    <>
      <PackagePlus data-icon="inline-start" aria-hidden="true" />
      {productsMessages.newProduct}
    </>
  )

  if (isMobile) {
    return (
      <Button asChild size="lg" className="h-11 px-4 font-semibold">
        <Link to={newProductPath}>{content}</Link>
      </Button>
    )
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      title={productFormMessages.newTitle}
      description={productFormMessages.dialogDescription}
      trigger={
        <Button type="button" size="lg" className="h-10 px-4 font-semibold">
          {content}
        </Button>
      }
    >
      <CreateProductForm onCreated={() => setOpen(false)} />
    </FormDialog>
  )
}
