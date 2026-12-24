export const nameSearchMinLength = 3

export function readMappedParam<T extends string>(
  map: Record<T, string | null>,
  value: string | null,
  fallback: T,
): T {
  const entry = Object.entries(map).find(([, urlValue]) => urlValue !== null && urlValue === value)
  return entry ? (entry[0] as T) : fallback
}

export function parsePageParam(value: string | null): number | null {
  if (value === null) {
    return 1
  }
  if (!/^\d+$/.test(value)) {
    return null
  }
  const page = Number(value)
  return page >= 1 ? page : null
}

export function writeSearchParam(searchParams: URLSearchParams, key: string, value: string | null) {
  if (value) {
    searchParams.set(key, value)
  } else {
    searchParams.delete(key)
  }
}
