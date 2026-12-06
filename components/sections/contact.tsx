import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'

export default function Contact() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid gap-8 rounded-3xl bg-teal-700 p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-12">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gold-300">We are here to help</p>
          <h2 className="text-3xl font-bold">Let&apos;s create something meaningful.</h2>
          <p className="mt-3 max-w-2xl text-teal-50">
            Ask us about custom designs, jewelry care, or our workshops. Our team will be happy to help.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-sm text-teal-50 sm:flex-row sm:gap-6">
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />Gateway Mall, Lilongwe</span>
            <a className="inline-flex items-center gap-2 hover:text-white" href="tel:+2651234567">
              <Phone className="h-4 w-4" />+265 1 234 567
            </a>
            <a className="inline-flex items-center gap-2 hover:text-white" href="mailto:benaiahjewelryarchitects@gmail.com">
              <Mail className="h-4 w-4" />Email our team
            </a>
          </div>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 font-semibold text-white transition hover:bg-gold-600"
        >
          Contact us <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}