import { ApiError, NetworkError, type ApiErrorItem } from '@/shared/api/errors'
import { stringifyJsonBody } from '@/shared/api/json-body'

const apiBasePath = '/api/v1'

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT'
  body?: unknown
}

function isApiErrorItem(value: unknown): value is ApiErrorItem {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const item = value as Record<string, unknown>
  return typeof item.code === 'string' && typeof item.message === 'string'
}

async function readErrorItems(response: Response): Promise<ApiErrorItem[]> {
  try {
    const payload: unknown = await response.json()
    if (typeof payload !== 'object' || payload === null) {
      return []
    }

    const errors = (payload as Record<string, unknown>).errors
    return Array.isArray(errors) ? errors.filter(isApiErrorItem) : []
  } catch {
    return []
  }
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' }
  const hasBody = options.body !== undefined

  if (hasBody) {
    headers['Content-Type'] = 'application/json'
  }

  let response: Response
  try {
    response = await fetch(`${apiBasePath}${path}`, {
      method: options.method ?? 'GET',
      credentials: 'include',
      headers,
      body: hasBody ? stringifyJsonBody(options.body) : undefined,
    })
  } catch {
    throw new NetworkError()
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readErrorItems(response))
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}
