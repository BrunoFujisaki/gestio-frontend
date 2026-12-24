import { productsMessages } from '@/features/products/messages'
import { Badge } from '@/shared/ui/badge'

type ProductStatusBadgeProps = {
  isActive: boolean
}

export function ProductStatusBadge({ isActive }: ProductStatusBadgeProps) {
  return isActive ? (
    <Badge variant="secondary">{productsMessages.active}</Badge>
  ) : (
    <Badge variant="outline">{productsMessages.inactive}</Badge>
  )
}
