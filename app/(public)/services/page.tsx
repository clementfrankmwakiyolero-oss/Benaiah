import { Gem, Palette, Hammer, Watch, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Gem,
    title: 'Jewelry Consultancy',
    description: 'Expert advice on jewelry selection, care, investment, and studio setup.',
    features: ['Jewelry Polishing & Cleaning', 'Jewelry Literacy', 'Jewelry and Watch Selection', 'Jewelry Studio Setup'],
    price: 'From $50/hour',
  },
  {
    icon: Palette,
    title: 'Jewelry Designing',
    description: 'Custom jewelry design services tailored to your vision and style.',
    features: ['Fine Jewelry Design', 'Costume Jewelry', 'Traditional Jewelry', 'CAD Design'],
    price: 'From $200',
  },
  {
    icon: Hammer,
    title: 'Jewelry Creation',
    description: 'Handcrafted jewelry made with precision and attention to detail.',
    features: ['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Pendants', 'Custom Commissions'],
    price: 'From $150',
  },
  {
    icon: Watch,
    title: 'Jewelry Accessories',
    description: 'Premium accessories to complement your jewelry collection.',
    features: ['Luxury Watches', 'Anklets', 'Cufflinks', 'Tie Clips'],
    price: 'From $80',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-teal-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            From consultancy to custom creation, we offer comprehensive jewelry services to meet all your needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.title} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition border border-gray-100">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 bg-teal-700/10 rounded-2xl flex items-center justify-center">
                    <Icon className="h-8 w-8 text-teal-700" />
                  </div>
                  <span className="text-gold-600 font-bold">{service.price}</span>
                </div>
                
                <h2 className="text-2xl font-bold mb-3">{service.title}</h2>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-700">
                      <span className="w-2 h-2 bg-gold-500 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link 
                  href="/contact"
                  className="inline-flex items-center gap-2 text-teal-700 font-semibold hover:text-teal-800 transition"
                >
                  Book This Service <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your jewelry needs, schedule a consultation, or book a training session.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact"
              className="bg-teal-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-teal-800 transition"
            >
              Contact Us
            </Link>
            <Link 
              href="/bookings"
              className="bg-gold-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-gold-600 transition"
            >
              Book a Class
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}