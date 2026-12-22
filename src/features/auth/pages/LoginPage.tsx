import { LoginForm } from '@/features/auth/components/LoginForm'
import { authMessages } from '@/features/auth/messages'
import { sharedMessages } from '@/shared/lib/messages'
import { useAuth } from '@/shared/session/use-auth'
import { ThemeToggle } from '@/shared/theme/ThemeToggle'
import { Alert, AlertDescription } from '@/shared/ui/alert'

export function LoginPage() {
  const { notice } = useAuth()

  return (
    <main className="relative flex min-h-dvh items-center justify-center px-6 py-16 sm:px-8">
      <p className="absolute top-4 left-4 flex h-9 items-center text-2xl font-bold tracking-tight lg:top-7 lg:left-7">
        {sharedMessages.brandName}
      </p>
      <ThemeToggle className="absolute top-4 right-4 lg:top-7 lg:right-7" />
      <div className="w-full max-w-sm">
        <h1 className="text-3xl leading-tight font-bold tracking-tight">{authMessages.title}</h1>
        <p className="mt-1.5 mb-6 text-base text-muted-foreground">{authMessages.subtitle}</p>
        {notice === 'expired' && (
          <Alert className="mb-4">
            <AlertDescription className="text-foreground">{sharedMessages.sessionExpired}</AlertDescription>
          </Alert>
        )}
        {notice === 'connection' && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription className="text-destructive">{sharedMessages.connectionError}</AlertDescription>
          </Alert>
        )}
        <LoginForm />
      </div>
    </main>
  )
}
