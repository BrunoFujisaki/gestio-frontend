export const cpfLength = 11

export function onlyCpfDigits(value: string): string {
  return value.replace(/\D/g, '').slice(0, cpfLength)
}

export function formatCpfInput(digits: string): string {
  const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 9)].filter(Boolean)
  const verifier = digits.slice(9, 11)
  return parts.join('.') + (verifier ? `-${verifier}` : '')
}
