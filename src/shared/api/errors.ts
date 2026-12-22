import { sharedMessages } from '@/shared/lib/messages'

export type ApiErrorItem = {
  code: string
  message: string
}

export class ApiError extends Error {
  readonly status: number
  readonly errors: ApiErrorItem[]

  constructor(status: number, errors: ApiErrorItem[]) {
    super(`Request failed with status ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }

  hasCode(code: string): boolean {
    return this.errors.some((item) => item.code === code)
  }
}

export class NetworkError extends Error {
  constructor() {
    super('Network request failed')
    this.name = 'NetworkError'
  }
}

export function getErrorMessages(error: unknown): string[] {
  if (error instanceof ApiError && error.errors.length > 0) {
    return error.errors.map((item) => item.message)
  }

  if (error instanceof NetworkError) {
    return [sharedMessages.connectionError]
  }

  return [sharedMessages.unexpectedError]
}
