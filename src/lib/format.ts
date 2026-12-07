export const formatNumber = (value: number, digits = 0) =>
  value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })

export const formatCurrency = (value: number) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', notation: 'compact' })

export const formatDateTime = (value: Date) =>
  value.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
