const fallbackPath = '/'
const loginPath = '/login'

function readFrom(state: unknown): unknown {
  if (typeof state !== 'object' || state === null) {
    return undefined
  }
  return (state as Record<string, unknown>).from
}

export function resolveReturnTo(state: unknown): string {
  const from = readFrom(state)

  if (typeof from !== 'string' || !from.startsWith('/') || from.startsWith('//') || from.startsWith('/\\')) {
    return fallbackPath
  }

  const path = from.split(/[?#]/)[0]
  if (path === loginPath || path === `${loginPath}/`) {
    return fallbackPath
  }

  return from
}
