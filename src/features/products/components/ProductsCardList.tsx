import { Link } from 'react-router'
import type { Product } from '@/features/products/api/list-products'
import { ProductStatusBadge } from '@/features/products/components/ProductStatusBadge'
import { productActionsMessages, productsMessages } from '@/features/products/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

type ProductsCardListProps = {
  products: Product[]
}

export function ProductsCardList({ products }: ProductsCardListProps) {
  return (
    <ul className="flex flex-col gap-3 md:hidden">
      {products.map((product) => (
        <li key={product.id}>
          <Card
            size="sm"
            className="relative transition-colors hover:bg-accent has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50"
          >
            <CardHeader>
              <CardTitle className="truncate text-base font-semibold">
                <Link
                  to={`/produtos/${product.id}/editar`}
                  aria-label={productActionsMessages.actionLabel(productActionsMessages.edit, product.name)}
                  className="outline-none after:absolute after:inset-0"
                >
                  {product.name}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="line-clamp-2 text-muted-foreground">
                {product.description ?? productsMessages.noDescription}
              </p>
              <div className="flex items-center justify-between gap-3">
                <span className="text-lg font-bold tabular-nums">{formatCurrency(product.price)}</span>
                <ProductStatusBadge isActive={product.isActive} />
              </div>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  )
}
