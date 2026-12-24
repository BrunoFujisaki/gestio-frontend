import { useId, useState } from 'react'
import { ChevronsUpDown } from 'lucide-react'
import { useCustomerSearch, useSelectedCustomer } from '@/features/sales/hooks/use-sale-customers'
import { salesMessages } from '@/features/sales/messages'
import { SearchFilter } from '@/shared/components/filters'
import { useDebouncedValue } from '@/shared/lib/hooks/use-debounced-value'
import { nameSearchMinLength } from '@/shared/lib/search-params'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'
import { Spinner } from '@/shared/ui/spinner'

const searchDelayMs = 300
const nameMaxLength = 150

type CustomerFilterProps = {
  customerId: string | null
  onChange: (customerId: string | null) => void
}

type CustomerOptionProps = {
  label: string
  detail?: string | null
  selected: boolean
  onSelect: () => void
}

function CustomerOption({ label, detail, selected, onSelect }: CustomerOptionProps) {
  return (
    <li>
      <Button
        type="button"
        variant="ghost"
        aria-current={selected ? 'true' : undefined}
        onClick={onSelect}
        className={cn('h-auto w-full flex-col items-start gap-0 px-2.5 py-2 text-left', selected && 'bg-muted')}
      >
        <span className="w-full truncate font-medium">{label}</span>
        {detail && <span className="text-xs text-muted-foreground tabular-nums">{detail}</span>}
      </Button>
    </li>
  )
}

export function CustomerFilter({ customerId, onChange }: CustomerFilterProps) {
  const labelId = useId()
  const valueId = useId()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, searchDelayMs)
  const selected = useSelectedCustomer(customerId)
  const search = useCustomerSearch(debouncedQuery)
  const messages = salesMessages
  const typedLength = query.trim().length
  const canSearch = debouncedQuery.trim().length >= nameSearchMinLength

  const selectedLabel =
    customerId === null
      ? messages.allCustomers
      : selected.data?.name ?? (selected.isError ? messages.selectedCustomer : messages.loadingCustomer)

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      setQuery('')
    }
  }

  const pick = (nextCustomerId: string | null) => {
    onChange(nextCustomerId)
    handleOpenChange(false)
  }

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <span id={labelId} className="text-sm font-medium">
        {messages.customerLabel}
      </span>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            aria-labelledby={`${labelId} ${valueId}`}
            className="w-full justify-between font-normal md:w-64"
          >
            <span id={valueId} className="truncate">
              {selectedLabel}
            </span>
            <ChevronsUpDown data-icon="inline-end" aria-hidden="true" className="text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-(--radix-popover-trigger-width) min-w-72">
          <SearchFilter
            label={messages.customerSearchLabel}
            placeholder={messages.customerSearchPlaceholder}
            maxLength={nameMaxLength}
            hint={typedLength > 0 && typedLength < nameSearchMinLength ? messages.customerSearchHint : undefined}
            value={query}
            onChange={setQuery}
            className="md:min-w-0"
          />
          <ul aria-label={messages.customerResultsLabel} className="flex max-h-64 flex-col overflow-y-auto">
            <CustomerOption
              label={messages.allCustomers}
              selected={customerId === null}
              onSelect={() => pick(null)}
            />
            {canSearch &&
              search.data?.map((customer) => (
                <CustomerOption
                  key={customer.id}
                  label={customer.name}
                  detail={customer.maskedCpf}
                  selected={customer.id === customerId}
                  onSelect={() => pick(customer.id)}
                />
              ))}
          </ul>
          {canSearch && search.isPending && (
            <p role="status" className="flex items-center gap-2 px-2.5 text-muted-foreground">
              <Spinner aria-hidden="true" role="presentation" />
              {messages.customerSearching}
            </p>
          )}
          {canSearch && search.isError && (
            <p role="alert" className="px-2.5 text-destructive">
              {messages.customerSearchError}
            </p>
          )}
          {canSearch && search.data?.length === 0 && (
            <p role="status" className="px-2.5 text-muted-foreground">
              {messages.customerSearchEmpty}
            </p>
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}
