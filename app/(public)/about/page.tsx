import { Gem, Users, Award, MapPin } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-teal-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Benaiah Jewelry Architects</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Crafting timeless pieces with passion, precision, and Malawian craftsmanship since our founding.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Benaiah Jewelry Architects was founded by Alexander Disman, a master Jewelry Designer, Maker, and Gemstone Cutter, together with James Mwambananji, a renowned Geologist and Mining expert.
            </p>
            <p className="text-gray-600 mb-4">
              Located at Gateway Mall in Area 47, Lilongwe, we specialize in designing, creating, and consulting on jewelry while offering professional training and literacy programs.
            </p>
            <p className="text-gray-600">
              Our mission is to build a strong jewelry industry in Malawi by combining traditional craftsmanship with modern design techniques, creating pieces that tell stories and celebrate life&apos;s precious moments.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <Gem className="h-10 w-10 text-gold-500 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Expert Craftsmanship</h3>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <Users className="h-10 w-10 text-gold-500 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Professional Training</h3>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <Award className="h-10 w-10 text-gold-500 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Certified Quality</h3>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <MapPin className="h-10 w-10 text-gold-500 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Local Presence</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Founders</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <div className="w-32 h-32 bg-teal-700 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                AD
              </div>
              <h3 className="text-xl font-bold mb-2">Alexander Disman</h3>
              <p className="text-gold-600 font-medium mb-4">Jewelry Designer, Maker & Gemstone Cutter</p>
              <p className="text-gray-600 text-sm">
                With years of experience in fine jewelry design and gemstone cutting, Alexander brings artistic vision and technical precision to every piece created at Benaiah.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <div className="w-32 h-32 bg-teal-700 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                JM
              </div>
              <h3 className="text-xl font-bold mb-2">James Mwambananji</h3>
              <p className="text-gold-600 font-medium mb-4">Geologist & Mining Expert</p>
              <p className="text-gray-600 text-sm">
                James ensures that every gemstone used in our jewelry meets the highest standards of quality and ethical sourcing, leveraging his expertise in geology and mining.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gem className="h-8 w-8 text-gold-500" />
            </div>
            <h3 className="text-xl font-bold mb-3">Quality</h3>
            <p className="text-gray-600">
              We use only the finest materials and employ rigorous quality control measures to ensure every piece meets our high standards.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-gold-500" />
            </div>
            <h3 className="text-xl font-bold mb-3">Community</h3>
            <p className="text-gray-600">
              We are committed to building the jewelry industry in Malawi through training, education, and creating employment opportunities.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-gold-500" />
            </div>
            <h3 className="text-xl font-bold mb-3">Integrity</h3>
            <p className="text-gray-600">
              We conduct our business with honesty, transparency, and ethical sourcing practices that respect both people and the environment.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}