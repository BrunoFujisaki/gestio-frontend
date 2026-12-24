import type { CustomerSortParam, CustomerStatusParam } from '@/features/customers/api/list-customers'
import type { CustomerFilters, CustomerFiltersPatch } from '@/features/customers/hooks/use-customer-filters'
import { customersMessages } from '@/features/customers/messages'
import {
  ClearFiltersButton,
  CpfFilter,
  DateRangeFilter,
  FilterCard,
  FilterRow,
  SearchFilter,
  ToggleFilter,
  type ToggleFilterOption,
} from '@/shared/components/filters'
import { nameSearchMinLength } from '@/shared/lib/search-params'

const nameMaxLength = 150

type CustomersFiltersProps = {
  filters: CustomerFilters
  onChange: (patch: CustomerFiltersPatch, options?: { replace?: boolean }) => void
  onClear: () => void
  showClear: boolean
  cpfErrors: string[]
}

const statusOptions: ToggleFilterOption<CustomerStatusParam>[] = [
  { value: 'active', label: customersMessages.statusActive },
  { value: 'inactive', label: customersMessages.statusInactive },
  { value: 'all', label: customersMessages.statusAll },
]

const sortOptions: ToggleFilterOption<CustomerSortParam>[] = [
  { value: 'name', label: customersMessages.sortName },
  { value: 'balance', label: customersMessages.sortBalance },
]

export function CustomersFilters({ filters, onChange, onClear, showClear, cpfErrors }: CustomersFiltersProps) {
  const nameLength = filters.name.trim().length
  const nameHint = nameLength > 0 && nameLength < nameSearchMinLength ? customersMessages.nameSearchHint : undefined

  return (
    <FilterCard label={customersMessages.filtersLabel}>
      <FilterRow className="md:items-start">
        <SearchFilter
          label={customersMessages.nameSearchLabel}
          placeholder={customersMessages.nameSearchPlaceholder}
          maxLength={nameMaxLength}
          hint={nameHint}
          value={filters.name}
          onChange={(name) => onChange({ name }, { replace: true })}
        />
        <CpfFilter
          label={customersMessages.cpfSearchLabel}
          placeholder={customersMessages.cpfSearchPlaceholder}
          value={filters.cpf}
          errors={cpfErrors}
          onChange={(cpf) => onChange({ cpf }, { replace: true })}
        />
      </FilterRow>
      <FilterRow>
        <ToggleFilter
          label={customersMessages.statusLabel}
          options={statusOptions}
          value={filters.status}
          onChange={(status) => onChange({ status })}
        />
        <ToggleFilter
          label={customersMessages.sortLabel}
          options={sortOptions}
          value={filters.sort}
          onChange={(sort) => onChange({ sort })}
        />
        <DateRangeFilter
          label={customersMessages.periodLabel}
          from={filters.from}
          to={filters.to}
          onFromChange={(from) => onChange({ from })}
          onToChange={(to) => onChange({ to })}
        />
        {showClear && <ClearFiltersButton onClick={onClear} />}
      </FilterRow>
    </FilterCard>
  )
}
