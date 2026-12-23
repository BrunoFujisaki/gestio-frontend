const decimalPattern = /^\d+(\.\d+)?$/

const marker = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
  byte.toString(16).padStart(2, '0'),
).join('')

const markedDecimalPattern = new RegExp(`"${marker}(\\d+(?:\\.\\d+)?)"`, 'g')

export class JsonDecimal {
  readonly value: string

  constructor(value: string) {
    if (!decimalPattern.test(value)) {
      throw new Error(`Invalid decimal: ${value}`)
    }
    this.value = value
  }

  toJSON(): string {
    return `${marker}${this.value}`
  }
}

export function stringifyJsonBody(body: unknown): string {
  return JSON.stringify(body).replace(markedDecimalPattern, '$1')
}
