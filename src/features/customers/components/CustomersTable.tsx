import { Link, useLocation } from 'react-router'
import type { CustomerListItem } from '@/features/customers/api/list-customers'
import { PendingAmount } from '@/features/customers/components/PendingAmount'
import { customersMessages } from '@/features/customers/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { formatDate } from '@/shared/lib/format-date'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'

type CustomersTableProps = {
  customers: CustomerListItem[]
}

export function CustomersTable({ customers }: CustomersTableProps) {
  const { search } = useLocation()

  return (
    <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
      <Table className="min-w-[760px] table-fixed">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="px-4 text-muted-foreground">{customersMessages.nameColumn}</TableHead>
            <TableHead className="w-[13%] px-4 text-muted-foreground">
              {customersMessages.createdAtColumn}
            </TableHead>
            <TableHead className="w-[17%] px-4 text-right text-muted-foreground">
              {customersMessages.purchasedColumn}
            </TableHead>
            <TableHead className="w-[17%] px-4 text-right text-muted-foreground">
              {customersMessages.paidColumn}
            </TableHead>
            <TableHead className="w-[19%] px-4 text-right text-muted-foreground">
              {customersMessages.pendingColumn}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className="relative cursor-pointer">
              <TableCell className="px-4 py-3">
                <div className="truncate font-semibold" title={customer.name}>
                  <Link
                    to={`/clientes/${customer.id}`}
                    state={{ listSearch: search }}
                    className="rounded-sm outline-none after:absolute after:inset-0 hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {customer.name}
                  </Link>
                </div>
                <div className="text-muted-foreground tabular-nums">
                  {customersMessages.cpfLabel}: {customer.maskedCpf ?? customersMessages.cpfMissing}
                </div>
              </TableCell>
              <TableCell className="px-4 py-3 tabular-nums">{formatDate(customer.createdAt)}</TableCell>
              <TableCell className="px-4 py-3 text-right tabular-nums">
                {formatCurrency(customer.purchasedInPeriod)}
              </TableCell>
              <TableCell className="px-4 py-3 text-right tabular-nums">
                {formatCurrency(customer.paidInPeriod)}
              </TableCell>
              <TableCell className="px-4 py-3 text-right">
                <PendingAmount amount={customer.pendingInPeriod} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
