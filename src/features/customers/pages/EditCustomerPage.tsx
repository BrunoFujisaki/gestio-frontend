import type { ReactNode } from 'react'
import { RotateCw } from 'lucide-react'
import { useParams } from 'react-router'
import { ReactivateCustomerButton } from '@/features/customers/components/detail/ReactivateCustomerButton'
import { EditCustomerForm } from '@/features/customers/components/form/EditCustomerForm'
import { useCustomer } from '@/features/customers/hooks/use-customer'
import { customerDetailMessages, customerFormMessages } from '@/features/customers/messages'
import { getErrorMessages, isNotFound } from '@/shared/api/errors'
import { FormPageLayout } from '@/shared/components/form/FormPageLayout'
import { useGoBack } from '@/shared/lib/hooks/use-go-back'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'

function EditCustomerSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-4">
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="mt-2 h-12 w-full" />
    </div>
  )
}

export function EditCustomerPage() {
  const { customerId = '' } = useParams()
  const customerQuery = useCustomer(customerId)
  const goBack = useGoBack(`/clientes/${customerId}`)
  const customer = customerQuery.data

  let content: ReactNode
  if (customerQuery.isError) {
    const notFound = isNotFound(customerQuery.error)
    content = (
      <Alert variant="destructive">
        <AlertTitle>{notFound ? customerDetailMessages.notFoundTitle : customerDetailMessages.loadErrorTitle}</AlertTitle>
        <AlertDescription>
          {notFound ? (
            <p>{customerDetailMessages.notFoundDescription}</p>
          ) : (
            <>
              {getErrorMessages(customerQuery.error).map((message) => (
                <p key={message}>{message}</p>
              ))}
              <Button
                variant="outline"
                className="mt-3"
                onClick={() => void customerQuery.refetch()}
                disabled={customerQuery.isRefetching}
              >
                <RotateCw data-icon="inline-start" aria-hidden="true" />
                {customerDetailMessages.retry}
              </Button>
            </>
          )}
        </AlertDescription>
      </Alert>
    )
  } else if (!customer) {
    content = <EditCustomerSkeleton />
  } else if (!customer.isActive) {
    content = (
      <Alert>
        <AlertTitle>{customerFormMessages.inactiveTitle}</AlertTitle>
        <AlertDescription>
          <p>{customerFormMessages.inactiveDescription}</p>
          <div className="mt-3">
            <ReactivateCustomerButton customerId={customer.id} />
          </div>
        </AlertDescription>
      </Alert>
    )
  } else {
    content = <EditCustomerForm customer={customer} onSaved={goBack} />
  }

  return (
    <FormPageLayout title={customerFormMessages.editTitle} onBack={goBack}>
      {content}
    </FormPageLayout>
  )
}
