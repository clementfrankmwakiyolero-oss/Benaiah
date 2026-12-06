'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Naomi',
    location: 'Lilongwe',
    content: 'Beautiful craftsmanship and friendly instructors. Bought a custom ring and I\'m thrilled with the quality and attention to detail.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Joseph',
    location: 'Blantyre',
    content: 'Great workshop — learned a lot in a single session. Highly recommend the beginner course to anyone interested in jewelry making.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Grace',
    location: 'Mzuzu',
    content: 'Fast shipping and the pieces look even better in person. Excellent customer service and beautiful packaging.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Hear from our satisfied customers about their experiences with Benaiah Jewelry Architects.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <Quote className="absolute top-6 right-6 h-8 w-8 text-gold-200" />
            
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold-500 text-gold-500" />
              ))}
            </div>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              &quot;{testimonial.content}&quot;
            </p>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-teal-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {testimonial.name[0]}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
