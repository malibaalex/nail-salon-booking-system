// Mirrors ServiceHelper.paginated
export type Service = {
  id: string
  name: string
  description: string | null
  imageUrl: string | null
  sortOrder: number
  price: string
  currencyCode: string
  durationMinutes: number
  isActive: boolean
}

export type Paginated<T> = {
  items: T[]
  meta: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}
