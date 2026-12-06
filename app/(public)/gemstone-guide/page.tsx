import { Gem, Sparkles, Shield, Eye } from 'lucide-react'

const gemstones = [
  {
    name: 'Diamond',
    color: 'Colorless',
    hardness: '10',
    birthstone: 'April',
    meaning: 'Strength, purity, and eternal love',
    image: '/images/gemstones/diamond.jpg',
  },
  {
    name: 'Ruby',
    color: 'Red',
    hardness: '9',
    birthstone: 'July',
    meaning: 'Passion, courage, and prosperity',
    image: '/images/gemstones/ruby.jpg',
  },
  {
    name: 'Sapphire',
    color: 'Blue',
    hardness: '9',
    birthstone: 'September',
    meaning: 'Wisdom, royalty, and divine favor',
    image: '/images/gemstones/sapphire.jpg',
  },
  {
    name: 'Emerald',
    color: 'Green',
    hardness: '7.5-8',
    birthstone: 'May',
    meaning: 'Rebirth, love, and wisdom',
    image: '/images/gemstones/emerald.jpg',
  },
  {
    name: 'Amethyst',
    color: 'Purple',
    hardness: '7',
    birthstone: 'February',
    meaning: 'Calm, balance, and peace',
    image: '/images/gemstones/amethyst.jpg',
  },
  {
    name: 'Topaz',
    color: 'Various',
    hardness: '8',
    birthstone: 'November',
    meaning: 'Strength, wisdom, and courage',
    image: '/images/gemstones/topaz.jpg',
  },
]

export default function GemstoneGuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-teal-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Gemstone Guide</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Learn about the unique properties, meanings, and care instructions for precious gemstones.
          </p>
        </div>
      </section>

      {/* Guide Sections */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gemstones.map((gem) => (
            <div key={gem.name} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="h-48 bg-gradient-to-br from-teal-700/20 to-gold-500/20 flex items-center justify-center">
                <Gem className="h-20 w-20 text-teal-700/50" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{gem.name}</h3>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p><span className="font-semibold">Color:</span> {gem.color}</p>
                  <p><span className="font-semibold">Hardness:</span> {gem.hardness} Mohs</p>
                  <p><span className="font-semibold">Birthstone:</span> {gem.birthstone}</p>
                </div>
                <p className="text-gray-700 text-sm italic">&quot;{gem.meaning}&quot;</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Care Tips */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Gemstone Care Tips</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Cleaning</h3>
              <p className="text-gray-600">
                Clean gemstones with mild soap and warm water. Avoid harsh chemicals and ultrasonic cleaners for delicate stones.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Storage</h3>
              <p className="text-gray-600">
                Store gemstones separately to prevent scratching. Use soft cloth bags or padded jewelry boxes.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Inspection</h3>
              <p className="text-gray-600">
                Have your gemstone jewelry inspected annually to ensure settings are secure and stones are undamaged.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}