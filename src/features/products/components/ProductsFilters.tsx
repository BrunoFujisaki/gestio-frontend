import type { ProductStatusParam } from '@/features/products/api/list-products'
import type { ProductFilters, ProductFiltersPatch } from '@/features/products/hooks/use-product-filters'
import { productsMessages } from '@/features/products/messages'
import { productNameMaxLength } from '@/features/products/schemas/product-form-schema'
import {
  ClearFiltersButton,
  FilterCard,
  FilterRow,
  SearchFilter,
  ToggleFilter,
  type ToggleFilterOption,
} from '@/shared/components/filters'
import { nameSearchMinLength } from '@/shared/lib/search-params'

type ProductsFiltersProps = {
  filters: ProductFilters
  onChange: (patch: ProductFiltersPatch, options?: { replace?: boolean }) => void
  onClear: () => void
  showClear: boolean
}

const statusOptions: ToggleFilterOption<ProductStatusParam>[] = [
  { value: 'active', label: productsMessages.statusActive },
  { value: 'inactive', label: productsMessages.statusInactive },
  { value: 'all', label: productsMessages.statusAll },
]

export function ProductsFilters({ filters, onChange, onClear, showClear }: ProductsFiltersProps) {
  const nameLength = filters.name.trim().length
  const nameHint = nameLength > 0 && nameLength < nameSearchMinLength ? productsMessages.nameSearchHint : undefined

  return (
    <FilterCard label={productsMessages.filtersLabel}>
      <FilterRow className="md:items-start">
        <SearchFilter
          label={productsMessages.nameSearchLabel}
          placeholder={productsMessages.nameSearchPlaceholder}
          maxLength={productNameMaxLength}
          hint={nameHint}
          value={filters.name}
          onChange={(name) => onChange({ name }, { replace: true })}
        />
        <ToggleFilter
          label={productsMessages.statusLabel}
          options={statusOptions}
          value={filters.status}
          onChange={(status) => onChange({ status })}
        />
        {showClear && <ClearFiltersButton onClick={onClear} />}
      </FilterRow>
    </FilterCard>
  )
}
