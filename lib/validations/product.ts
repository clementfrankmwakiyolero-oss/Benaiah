import * as z from 'zod'

export const productSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().positive('Price must be positive'),
  oldPrice: z.number().positive().optional(),
  categoryId: z.string().min(1, 'Category is required'),
  image: z.string().min(1, 'Image is required'),
  badge: z.enum(['New', 'Sale', 'Limited']).optional(),
  featured: z.boolean().default(false),
  stock: z.number().int().min(0, 'Stock cannot be negative'),
})

export type ProductInput = z.infer<typeof productSchema>
