export function priceWithVat(netPrice: number, vatRate: number) {
  return Math.round(netPrice * (1 + vatRate / 100) * 100) / 100
}
