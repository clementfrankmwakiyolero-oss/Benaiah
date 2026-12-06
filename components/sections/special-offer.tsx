'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function SpecialOffer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 7,
    minutes: 12,
    seconds: 10,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 }
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ]

  return (
    <section className="py-16 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-800 to-teal-900 text-white"
      >
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10" />
        
        <div className="relative grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
          <div>
            <Badge className="bg-gold-500 text-white mb-4 text-sm px-4 py-1">-20% OFF</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Special Offer</h2>
            <p className="text-teal-100 text-lg mb-6">Minimalist single-layer leaf bracelet — elegant and delicate. Perfect for everyday wear or special occasions.</p>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl line-through text-teal-300">$298.00</span>
              <span className="text-5xl font-bold text-gold-400">$200.00</span>
            </div>

            <div className="flex gap-4 mb-8">
              {timeUnits.map((unit) => (
                <div key={unit.label} className="text-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                    <div className="text-2xl md:text-3xl font-bold text-white">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="text-xs uppercase tracking-wider text-teal-200 mt-1">
                      {unit.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-white px-8">
              Shop Now
            </Button>
          </div>

          <div className="relative">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <img
                src="/images/special-offer.jpg"
                alt="Special Offer - Leaf Bracelet"
                className="rounded-2xl w-full h-80 object-cover shadow-2xl"
              />
            </motion.div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-500 rounded-full blur-2xl opacity-50" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
