'use client'

import { motion } from 'framer-motion'
import { Gem, Palette, Hammer, Watch, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const services = [
  {
    icon: Gem,
    title: 'Jewelry Consultancy',
    description: 'Expert advice on jewelry selection, care, and investment.',
    features: ['Jewelry Polishing & Cleaning', 'Jewelry Literacy', 'Jewelry and Watch Selection', 'Jewelry Studio Setup'],
    link: '/services#consultancy',
  },
  {
    icon: Palette,
    title: 'Jewelry Designing',
    description: 'Custom jewelry design services tailored to your vision.',
    features: ['Fine Jewelry', 'Costume Jewelry', 'Traditional Jewelry'],
    link: '/services#designing',
  },
  {
    icon: Hammer,
    title: 'Jewelry Creation',
    description: 'Handcrafted jewelry made with precision and care.',
    features: ['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Pendants'],
    link: '/services#creation',
  },
  {
    icon: Watch,
    title: 'Jewelry Accessories',
    description: 'Premium accessories to complement your collection.',
    features: ['Watches', 'Anklets', 'Cufflinks'],
    link: '/services#accessories',
  },
]

export default function Services() {
  return (
    <section className="py-16 container mx-auto px-4 bg-gray-50/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Professional Services</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Expert craftsmanship, personalized consultations, and world-class jewelry design services tailored to your needs.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-gold-500/50 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-teal-700/10 rounded-2xl flex items-center justify-center group-hover:bg-teal-700 transition-colors duration-300 flex-shrink-0">
                  <Icon className="h-8 w-8 text-teal-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-gold-500 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link href={service.link}>
                <Button variant="ghost" className="text-gold-600 hover:text-gold-700 hover:bg-gold-50 group">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
