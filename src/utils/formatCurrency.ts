export const formatCurrency = (pence: number, currency: string): string => {
  const major = pence / 100
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
  }).format(major)
}
