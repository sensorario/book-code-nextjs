import { describe, expect, it } from 'vitest'
import { priceWithVat } from './price'

describe('priceWithVat', () => {
  it("aggiunge l'IVA al 22 per cento", () => {
    expect(priceWithVat(100, 22)).toBe(122)
  })

  it('arrotonda a due decimali', () => {
    expect(priceWithVat(9.99, 22)).toBe(12.19)
  })

  it("con aliquota zero restituisce l'imponibile", () => {
    expect(priceWithVat(50, 0)).toBe(50)
  })
})
