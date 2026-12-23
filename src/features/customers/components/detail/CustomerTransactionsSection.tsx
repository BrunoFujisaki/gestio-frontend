import { useState } from 'react'
import type { CustomerTransaction } from '@/features/customers/api/list-customer-transactions'
import { SectionEmpty, SectionError, SectionSkeleton } from '@/features/customers/components/detail/SectionState'
import { SectionPager } from '@/features/customers/components/detail/SectionPager'
import { useCustomerTransactions } from '@/features/customers/hooks/use-customer-transactions'
import { customerDetailMessages } from '@/features/customers/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { formatDate, formatTime } from '@/shared/lib/format-date'
import type { PeriodParams } from '@/shared/lib/period'
import { cn } from '@/shared/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'

type CustomerTransactionsSectionProps = {
  customerId: string
  period: PeriodParams
  isPeriodActive: boolean
}

const messages = customerDetailMessages

function transactionLabel(transaction: CustomerTransaction): string {
  if (transaction.source === 'ItemQuantityChanged') {
    return transaction.direction === 'Debit' ? messages.quantityIncreased : messages.quantityDecreased
  }
  return messages.transactionSource[transaction.source] ?? transaction.source
}

function itemDetail(transaction: CustomerTransaction): string | null {
  return transaction.productName ? messages.itemDetail(transaction.quantity, transaction.productName) : null
}

function TransactionAmount({ transaction }: { transaction: CustomerTransaction }) {
  const isCredit = transaction.direction === 'Credit'
  const sign = isCredit ? messages.creditSign : messages.debitSign

  return (
    <span className={cn('font-semibold whitespace-nowrap tabular-nums', isCredit && 'text-credit')}>
      {sign} {formatCurrency(transaction.amount)}
    </span>
  )
}

function TransactionsTable({ transactions }: { transactions: CustomerTransaction[] }) {
  return (
    <div className="hidden md:block">
      <Table className="table-fixed">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[28%] text-muted-foreground">{messages.dateColumn}</TableHead>
            <TableHead className="text-muted-foreground">{messages.entryColumn}</TableHead>
            <TableHead className="w-[30%] text-right text-muted-foreground">{messages.amountColumn}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="py-3 tabular-nums">
                <div>{formatDate(transaction.createdAt)}</div>
                <div className="text-muted-foreground">{formatTime(transaction.createdAt)}</div>
              </TableCell>
              <TableCell className="py-3">
                <div className="truncate">{transactionLabel(transaction)}</div>
                <div className="truncate text-muted-foreground" title={itemDetail(transaction) ?? undefined}>
                  {[itemDetail(transaction), messages.saleNumber(transaction.saleNumber)]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              </TableCell>
              <TableCell className="py-3 text-right">
                <TransactionAmount transaction={transaction} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function TransactionsList({ transactions }: { transactions: CustomerTransaction[] }) {
  return (
    <ul className="md:hidden">
      {transactions.map((transaction) => (
        <li
          key={transaction.id}
          className="flex items-center justify-between gap-3 border-b py-3 first:pt-0 last:border-b-0"
        >
          <div className="min-w-0">
            <p className="truncate font-medium">{transactionLabel(transaction)}</p>
            {itemDetail(transaction) && <p className="truncate text-sm">{itemDetail(transaction)}</p>}
            <p className="text-sm text-muted-foreground tabular-nums">
              {messages.saleNumber(transaction.saleNumber)} · {formatDate(transaction.createdAt)}{' '}
              {formatTime(transaction.createdAt)}
            </p>
          </div>
          <TransactionAmount transaction={transaction} />
        </li>
      ))}
    </ul>
  )
}

export function CustomerTransactionsSection({ customerId, period, isPeriodActive }: CustomerTransactionsSectionProps) {
  const [page, setPage] = useState(1)
  const { items, totalItems, totalPages, isPending, isError, error, refetch } = useCustomerTransactions(
    customerId,
    period,
    page,
  )
  const isLoaded = !isPending && !isError

  return (
    <Card size="sm" className="min-w-0">
      <section aria-labelledby="customer-transactions-title" className="flex flex-col gap-(--card-spacing)">
        <CardHeader>
          <CardTitle id="customer-transactions-title" className="text-base font-semibold">
            <h2>{messages.transactionsTitle}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {isPending && <SectionSkeleton />}
          {isError && <SectionError title={messages.transactionsError} error={error} onRetry={refetch} />}
          {isLoaded && totalItems === 0 && (
            <SectionEmpty message={isPeriodActive ? messages.transactionsEmptyInPeriod : messages.transactionsEmpty} />
          )}
          {isLoaded && items.length > 0 && (
            <>
              <TransactionsTable transactions={items} />
              <TransactionsList transactions={items} />
            </>
          )}
          {!isError && totalPages > 0 && (
            <SectionPager
              label={messages.pagerLabel(messages.transactionsTitle)}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </CardContent>
      </section>
    </Card>
  )
}
