import { Role, BookingStatus, InquiryStatus } from '@prisma/client'

export type { Role, BookingStatus, InquiryStatus }

export interface SessionUser {
  id: string
  email: string
  name?: string | null
  image?: string | null
  role: Role
}

export interface ProductWithCategory {
  id: string
  name: string
  description: string
  price: number
  oldPrice?: number | null
  image: string
  images: string[]
  badge?: string | null
  featured: boolean
  stock: number
  category: {
    id: string
    name: string
  }
  createdAt: Date
  updatedAt: Date
}

export interface CategoryWithProducts {
  id: string
  name: string
  description?: string | null
  image?: string | null
  products: ProductWithCategory[]
}
