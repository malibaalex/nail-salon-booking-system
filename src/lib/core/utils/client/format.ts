export const formatPrice = (price: string, currencyCode: string) => {
  const amount = Number(price)
  if (!Number.isFinite(amount)) return `${currencyCode} ${price}`
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 2,
  }).format(amount)
}

export const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60
  if (hours === 0) return `${minutes} min`
  if (remaining === 0) return `${hours} hr`
  return `${hours} hr ${remaining} min`
}
