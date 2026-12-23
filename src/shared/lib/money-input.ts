export const moneyInputMaxDigits = 18

const centsDigits = 2

function splitDigits(digits: string): { whole: string; cents: string } {
  const padded = digits.padStart(centsDigits + 1, '0')
  return { whole: padded.slice(0, -centsDigits), cents: padded.slice(-centsDigits) }
}

export function onlyMoneyDigits(value: string): string {
  return value.replace(/\D/g, '').replace(/^0+/, '').slice(0, moneyInputMaxDigits)
}

export function formatMoneyInput(digits: string): string {
  if (digits === '') {
    return ''
  }
  const { whole, cents } = splitDigits(digits)
  return `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${cents}`
}

export function moneyDigitsToDecimal(digits: string): string {
  const { whole, cents } = splitDigits(digits)
  return `${whole}.${cents}`
}

export function amountToMoneyDigits(amount: number): string {
  return onlyMoneyDigits(amount.toFixed(centsDigits))
}
