import { Mail } from 'lucide-react'

export default function Newsletter() {
  return (
    <section className="bg-gray-50 px-4 py-16">
      <div className="container mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-700">
          <Mail className="h-6 w-6" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">A little more brilliance in your inbox</h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Get in touch to hear about new collections, custom designs, and upcoming workshops.
        </p>
        <a
          href="mailto:benaiahjewelryarchitects@gmail.com?subject=Newsletter%20subscription"
          className="mt-6 inline-flex rounded-full bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800"
        >
          Request email updates
        </a>
      </div>
    </section>
  )
}