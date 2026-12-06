'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/utils'

const products = [
  { id: 1, name: 'Single-layer circular bar bracelet', price: 295, oldPrice: 390, badge: 'Sale', image: '/images/products/1.jpg', category: 'Bracelets' },
  { id: 2, name: 'Ball dangle earrings, model 647', price: 295, image: '/images/products/2.jpg', category: 'Earrings' },
  { id: 3, name: 'Ball dangle earrings, model 647', price: 295, image: '/images/products/3.jpg', category: 'Earrings' },
  { id: 4, name: 'Gemstone ring', price: 295, badge: 'New', image: '/images/products/4.jpg', category: 'Rings' },
  { id: 5, name: 'Gold stack bracelet', price: 295, image: '/images/products/5.jpg', category: 'Bracelets' },
  { id: 6, name: 'Heart pendant necklace', price: 295, badge: 'Sale', image: '/images/products/6.jpg', category: 'Necklaces' },
  { id: 7, name: 'Star charm necklace', price: 295, image: '/images/products/7.jpg', category: 'Necklaces' },
  { id: 8, name: 'Pearl & gold ring', price: 295, image: '/images/products/8.jpg', category: 'Rings' },
]

export default function LatestProducts() {
  return (
    <section className="py-16 container mx-auto px-4 bg-gray-50/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Latest <span className="text-gold-500">Products</span>
          </h2>
          <p className="text-gray-600">Discover our newest arrivals and featured pieces</p>
        </div>
        <Link href="/products">
          <Button variant="outline" className="border-gold-500 text-gold-600 hover:bg-gold-50">
            View All Products
          </Button>
        </Link>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
          >
            <div className="relative overflow-hidden rounded-xl mb-4 aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {product.badge && (
                <Badge className={`absolute top-3 left-3 ${product.badge === 'Sale' ? 'bg-red-500' : 'bg-teal-700'} text-white`}>
                  {product.badge}
                </Badge>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            
            <div className="space-y-2">
              <p className="text-xs text-gold-600 font-medium uppercase tracking-wider">{product.category}</p>
              <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-gold-600 transition min-h-[2.5rem]">
                {product.name}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-gold-600 font-bold text-lg">{formatPrice(product.price)}</span>
                {product.oldPrice && (
                  <span className="text-gray-400 line-through text-sm">{formatPrice(product.oldPrice)}</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
