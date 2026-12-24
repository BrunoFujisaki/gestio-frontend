import { CustomerFilter } from '@/features/sales/components/CustomerFilter'
import type { SaleFilters, SaleFiltersPatch, SaleStatusFilter } from '@/features/sales/hooks/use-sale-filters'
import { salesMessages } from '@/features/sales/messages'
import {
  ClearFiltersButton,
  DateRangeFilter,
  FilterCard,
  FilterRow,
  ToggleFilter,
  type ToggleFilterOption,
} from '@/shared/components/filters'
import { Toggle } from '@/shared/ui/toggle'

type SalesFiltersProps = {
  filters: SaleFilters
  onChange: (patch: SaleFiltersPatch) => void
  onClear: () => void
  showClear: boolean
}

const statusOptions: ToggleFilterOption<SaleStatusFilter>[] = [
  { value: 'all', label: salesMessages.statusAll },
  { value: 'Open', label: salesMessages.statusOpen },
  { value: 'Finalized', label: salesMessages.statusFinalized },
  { value: 'Canceled', label: salesMessages.statusCanceled },
]

export function SalesFilters({ filters, onChange, onClear, showClear }: SalesFiltersProps) {
  return (
    <FilterCard label={salesMessages.filtersLabel}>
      <FilterRow>
        <CustomerFilter customerId={filters.customerId} onChange={(customerId) => onChange({ customerId })} />
        <ToggleFilter
          label={salesMessages.statusLabel}
          options={statusOptions}
          value={filters.status}
          onChange={(status) => onChange({ status })}
        />
      </FilterRow>
      <FilterRow>
        <DateRangeFilter
          label={salesMessages.periodLabel}
          from={filters.from}
          to={filters.to}
          onFromChange={(from) => onChange({ from })}
          onToChange={(to) => onChange({ to })}
        />
        <Toggle
          variant="outline"
          pressed={filters.pendingOnly}
          onPressedChange={(pendingOnly) => onChange({ pendingOnly })}
          className="h-9 w-fit px-3"
        >
          {salesMessages.pendingOnly}
        </Toggle>
        {showClear && <ClearFiltersButton onClick={onClear} />}
      </FilterRow>
    </FilterCard>
  )
}
