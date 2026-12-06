'use client'

import Link from 'next/link'
import { Circle, Watch, Crown, Ear, Link2, Link as LinkIcon } from 'lucide-react'
import { motion } from 'framer-motion'

const categories = [
  { name: 'Rings', icon: Circle, link: '/products?cat=rings', color: 'bg-rose-50' },
  { name: 'Watches', icon: Watch, link: '/products?cat=watches', color: 'bg-blue-50' },
  { name: 'Crowns', icon: Crown, link: '/products?cat=crowns', color: 'bg-amber-50' },
  { name: 'Earrings', icon: Ear, link: '/products?cat=earrings', color: 'bg-purple-50' },
  { name: 'Necklaces', icon: Link2, link: '/products?cat=necklaces', color: 'bg-emerald-50' },
  { name: 'Bracelets', icon: LinkIcon, link: '/products?cat=bracelets', color: 'bg-cyan-50' },
]

export default function Categories() {
  return (
    <section className="py-16 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Discover our exquisite collection of handcrafted jewelry, organized by category to help you find the perfect piece.</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((category, index) => {
          const Icon = category.icon
          return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={category.link}
                className="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gold-500/30 hover:-translate-y-1"
              >
                <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-teal-700" />
                </div>
                <span className="font-semibold text-gray-900 group-hover:text-gold-600 transition">{category.name}</span>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
