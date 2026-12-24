import type { SaleSummary } from '@/features/sales/api/list-sales'
import { SaleCustomer } from '@/features/sales/components/SaleCustomer'
import { SalePendingAmount } from '@/features/sales/components/SalePendingAmount'
import { SaleStatusBadge } from '@/features/sales/components/SaleStatusBadge'
import { salesMessages } from '@/features/sales/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { formatDate, formatTime } from '@/shared/lib/format-date'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'

type SalesTableProps = {
  sales: SaleSummary[]
}

export function SalesTable({ sales }: SalesTableProps) {
  const messages = salesMessages

  return (
    <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
      <Table className="min-w-[900px] table-fixed">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[8%] px-4 text-muted-foreground">{messages.saleColumn}</TableHead>
            <TableHead className="w-[13%] px-4 text-muted-foreground">{messages.dateColumn}</TableHead>
            <TableHead className="px-4 text-muted-foreground">{messages.customerColumn}</TableHead>
            <TableHead className="w-[8%] px-4 text-muted-foreground">{messages.itemsColumn}</TableHead>
            <TableHead className="w-[11%] px-4 text-muted-foreground">{messages.statusColumn}</TableHead>
            <TableHead className="w-[12%] px-4 text-right text-muted-foreground">{messages.paidColumn}</TableHead>
            <TableHead className="w-[12%] px-4 text-right text-muted-foreground">{messages.pendingColumn}</TableHead>
            <TableHead className="w-[12%] px-4 text-right text-muted-foreground">{messages.totalColumn}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sales.map((sale) => (
            <TableRow key={sale.id}>
              <TableCell className="px-4 py-3 font-semibold tabular-nums">{sale.number}</TableCell>
              <TableCell className="px-4 py-3 tabular-nums">
                <div>{formatDate(sale.createdAt)}</div>
                <div className="text-muted-foreground">{formatTime(sale.createdAt)}</div>
              </TableCell>
              <TableCell className="px-4 py-3">
                <SaleCustomer sale={sale} />
              </TableCell>
              <TableCell className="px-4 py-3 tabular-nums">{sale.itemCount}</TableCell>
              <TableCell className="px-4 py-3">
                <SaleStatusBadge status={sale.status} />
              </TableCell>
              <TableCell className="px-4 py-3 text-right tabular-nums">{formatCurrency(sale.netPaid)}</TableCell>
              <TableCell className="px-4 py-3 text-right">
                <SalePendingAmount sale={sale} />
              </TableCell>
              <TableCell className="px-4 py-3 text-right font-semibold tabular-nums">
                {formatCurrency(sale.total)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
