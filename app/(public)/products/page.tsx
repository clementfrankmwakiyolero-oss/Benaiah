'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, Grid, List } from 'lucide-react'

const categories = ['All', 'Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Watches', 'Crowns']

const products = [
  { id: 1, name: 'Single-layer circular bar bracelet', price: 295, oldPrice: 390, category: 'Bracelets', badge: 'Sale', image: '/images/products/1.jpg' },
  { id: 2, name: 'Ball dangle earrings, model 647', price: 295, category: 'Earrings', image: '/images/products/2.jpg' },
  { id: 3, name: 'Ball dangle earrings, model 647', price: 295, category: 'Earrings', image: '/images/products/3.jpg' },
  { id: 4, name: 'Gemstone ring', price: 295, category: 'Rings', badge: 'New', image: '/images/products/4.jpg' },
  { id: 5, name: 'Gold stack bracelet', price: 295, category: 'Bracelets', image: '/images/products/5.jpg' },
  { id: 6, name: 'Heart pendant necklace', price: 295, category: 'Necklaces', badge: 'Sale', image: '/images/products/6.jpg' },
  { id: 7, name: 'Star charm necklace', price: 295, category: 'Necklaces', image: '/images/products/7.jpg' },
  { id: 8, name: 'Pearl & gold ring', price: 295, category: 'Rings', image: '/images/products/8.jpg' },
  { id: 9, name: 'Luxury Gold Watch', price: 1200, category: 'Watches', image: '/images/products/9.jpg' },
  { id: 10, name: 'Diamond Crown', price: 2500, category: 'Crowns', badge: 'Limited', image: '/images/products/10.jpg' },
  { id: 11, name: 'Silver Hoop Earrings', price: 150, category: 'Earrings', image: '/images/products/11.jpg' },
  { id: 12, name: 'Emerald Necklace', price: 890, category: 'Necklaces', badge: 'New', image: '/images/products/12.jpg' },
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-teal-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Collection</h1>
          <p className="text-white/90 max-w-2xl">
            Discover our handcrafted jewelry pieces, from everyday elegance to statement luxury.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:border-teal-700"
              />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                    selectedCategory === category
                      ? 'bg-teal-700 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-teal-700 text-white' : 'bg-gray-100'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-teal-700 text-white' : 'bg-gray-100'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 container mx-auto px-4">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        ) : (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'
              : 'space-y-4'
          }>
            {filteredProducts.map((product) => (
              <div 
                key={product.id} 
                className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group ${
                  viewMode === 'list' ? 'flex gap-6 p-4' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-48 h-48' : 'aspect-square'}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-teal-700 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className={viewMode === 'list' ? 'flex-1 flex flex-col justify-center' : 'p-4'}>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</span>
                  <h3 className="font-semibold mt-1 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-gold-600 font-bold text-lg">${product.price}</span>
                    {product.oldPrice && (
                      <span className="text-gray-400 line-through text-sm">${product.oldPrice}</span>
                    )}
                  </div>
                  <button className="mt-4 bg-teal-700 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-teal-800 transition w-full">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}