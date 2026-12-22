import { ApiError } from '@/shared/api/errors'

let unauthorizedHandler: (() => void) | null = null

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler
}

export function notifyUnauthorized(error: unknown): void {
  if (error instanceof ApiError && error.status === 401 && error.hasCode('unauthorized')) {
    unauthorizedHandler?.()
  }
}
