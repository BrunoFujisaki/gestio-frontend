import type { Product } from '@/features/products/api/list-products'
import { DeactivateProductButton } from '@/features/products/components/DeactivateProductButton'
import { EditProductButton } from '@/features/products/components/EditProductButton'
import { ProductStatusBadge } from '@/features/products/components/ProductStatusBadge'
import { ReactivateProductButton } from '@/features/products/components/ReactivateProductButton'
import { productActionsMessages, productsMessages } from '@/features/products/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { formatDate } from '@/shared/lib/format-date'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'

type ProductsTableProps = {
  products: Product[]
}

export function ProductsTable({ products }: ProductsTableProps) {
  const messages = productsMessages

  return (
    <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
      <Table className="min-w-[860px] table-fixed">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="px-4 text-muted-foreground">{messages.nameColumn}</TableHead>
            <TableHead className="w-[26%] px-4 text-muted-foreground">{messages.descriptionColumn}</TableHead>
            <TableHead className="w-[13%] px-4 text-muted-foreground">{messages.updatedAtColumn}</TableHead>
            <TableHead className="w-[10%] px-4 text-muted-foreground">{messages.statusColumn}</TableHead>
            <TableHead className="w-[12%] px-4 text-right text-muted-foreground">{messages.priceColumn}</TableHead>
            <TableHead className="w-[196px] px-4 text-right text-muted-foreground">
              <span className="sr-only">{messages.actionsColumn}</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="px-4 py-3">
                <div className="truncate font-semibold" title={product.name}>
                  {product.name}
                </div>
              </TableCell>
              <TableCell className="px-4 py-3 text-muted-foreground">
                <div className="truncate" title={product.description ?? undefined}>
                  {product.description ?? messages.noDescription}
                </div>
              </TableCell>
              <TableCell className="px-4 py-3 tabular-nums">{formatDate(product.updatedAt)}</TableCell>
              <TableCell className="px-4 py-3">
                <ProductStatusBadge isActive={product.isActive} />
              </TableCell>
              <TableCell className="px-4 py-3 text-right font-semibold tabular-nums">
                {formatCurrency(product.price)}
              </TableCell>
              <TableCell className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <EditProductButton product={product} />
                  {product.isActive ? (
                    <DeactivateProductButton product={product} label={productActionsMessages.deactivate} />
                  ) : (
                    <ReactivateProductButton product={product} label={productActionsMessages.reactivate} />
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
