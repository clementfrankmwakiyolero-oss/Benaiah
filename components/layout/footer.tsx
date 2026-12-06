import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-teal-700 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Benaiah Jewelry Architects</h3>
            <p className="text-teal-100 text-sm leading-relaxed">
              We design, craft and teach. Visit our store at Gateway Mall or join a workshop led by experienced artisans. Crafted with care in Malawi.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center hover:bg-gold-500 transition" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center hover:bg-gold-500 transition" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://wa.me/2659xxxxxxx" className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center hover:bg-green-500 transition" aria-label="WhatsApp">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="text-teal-100 hover:text-white transition">Products</Link></li>
              <li><Link href="/services" className="text-teal-100 hover:text-white transition">Services</Link></li>
              <li><Link href="/bookings" className="text-teal-100 hover:text-white transition">Workshops</Link></li>
              <li><Link href="/about" className="text-teal-100 hover:text-white transition">About Us</Link></li>
              <li><Link href="/gemstone-guide" className="text-teal-100 hover:text-white transition">Gemstone Guide</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-teal-100">
              <li>Jewelry Consultancy</li>
              <li>Custom Design</li>
              <li>Jewelry Creation</li>
              <li>Training & Workshops</li>
              <li>Repairs & Restoration</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-400" />
                <span className="text-teal-100">Gateway Mall, Lilongwe, Malawi</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-400" />
                <span className="text-teal-100">+265 1 234 567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-400" />
                <span className="text-teal-100">support@benaiahjewelry.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-teal-200 text-sm">
            © {currentYear} Benaiah Jewelry Architects. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-teal-200">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
