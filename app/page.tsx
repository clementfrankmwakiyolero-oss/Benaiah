import Hero from '@/components/sections/hero'
import Categories from '@/components/sections/categories'
import SpecialOffer from '@/components/sections/special-offer'
import LatestProducts from '@/components/sections/latest-products'
import Testimonials from '@/components/sections/testimonials'
import Services from '@/components/sections/services'
import Contact from '@/components/sections/contact'
import Newsletter from '@/components/sections/newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <SpecialOffer />
      <LatestProducts />
      <Testimonials />
      <Services />
      <Contact />
      <Newsletter />
    </>
  )
}
