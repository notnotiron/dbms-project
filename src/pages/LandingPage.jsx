import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, MapPin, Calendar, ChevronRight, Mountain, Wind, Waves, Shield } from 'lucide-react'
import DestinationCard from '../components/cards/DestinationCard'
import PackageCard from '../components/cards/PackageCard'
import { destinationService, packageService } from '../services/api'
import { HERO_IMAGES } from '../config/images'

const features = [
  { icon: Mountain, title: 'Pristine Mountains', desc: 'Trek through untouched Himalayan landscapes with world-class guides.' },
  { icon: Wind, title: 'Sacred Monasteries', desc: 'Explore centuries-old Buddhist monasteries perched on mountain peaks.' },
  { icon: Waves, title: 'Glacial Lakes', desc: 'Discover crystal-clear glacial lakes surrounded by dramatic mountain scenery.' },
  { icon: Shield, title: 'Trusted Guides', desc: 'All tours led by certified local experts with deep knowledge of the region.' },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [season, setSeason] = useState('')
  const [heroIndex, setHeroIndex] = useState(0)
  const [destinations, setDestinations] = useState([])
  const [packages, setPackages] = useState([])

  useEffect(() => {
    const timer = setInterval(() => setHeroIndex(i => (i + 1) % HERO_IMAGES.length), 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    destinationService.getAll().then(setDestinations).catch(() => {})
    packageService.getAll().then(setPackages).catch(() => {})
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (season) params.set('season', season)
    navigate(`/destinations?${params.toString()}`)
  }

  const quickTags = destinations.slice(0, 4).map(d => d.name)

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={img}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{ backgroundImage: `url(${img})`, opacity: i === heroIndex ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-white/20">
              <MapPin className="w-3.5 h-3.5 text-teal-300" /> Discover Sikkim, India
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              The Himalayas<br /><span className="text-teal-300">Await You</span>
            </h1>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Journey through misty mountain passes, ancient monasteries, and vibrant cultures in the jewel of Northeast India.
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-2xl flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-2.5 flex-1 px-3">
              <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 py-2 text-gray-700 placeholder-gray-400 focus:outline-none text-sm bg-transparent"
              />
            </div>
            <div className="w-px bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2.5 px-3">
              <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <select
                value={season}
                onChange={e => setSeason(e.target.value)}
                className="py-2 text-gray-500 focus:outline-none text-sm bg-transparent cursor-pointer"
              >
                <option value="">Any Season</option>
                <option value="March">Spring (Mar–May)</option>
                <option value="June">Summer (Jun–Aug)</option>
                <option value="October">Autumn (Oct–Nov)</option>
                <option value="December">Winter (Dec–Feb)</option>
              </select>
            </div>
            <button type="submit" className="btn-primary px-6 py-2.5 whitespace-nowrap">Search</button>
          </motion.form>

          {quickTags.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap justify-center gap-3 mt-6"
            >
              {quickTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => navigate(`/destinations?search=${tag}`)}
                  className="text-white/80 hover:text-white text-sm flex items-center gap-1 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-teal-300" /> {tag}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: `${destinations.length}`, label: 'Destinations' },
              { value: `${packages.length}`, label: 'Tour Packages' },
              { value: '500+', label: 'Happy Travellers' },
              { value: '4.8★', label: 'Average Rating' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-primary-600">{stat.value}</p>
                <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Featured Destinations</h2>
            <p className="text-gray-500 text-lg">Handpicked destinations for the ultimate Sikkim experience</p>
          </div>
          {destinations.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-72 rounded-2xl bg-gray-200 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.slice(0, 6).map((dest, i) => (
                <DestinationCard key={dest.destination_id} destination={dest} index={i} />
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <button onClick={() => navigate('/destinations')} className="btn-secondary px-6 py-3 inline-flex items-center gap-2">
              View All Destinations <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why SikkimTrails */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Why SikkimTrails?</h2>
            <p className="text-gray-500 text-lg">Everything you need for the perfect mountain getaway</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-gray-50 hover:bg-primary-50 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                  <f.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Popular Tour Packages</h2>
            <p className="text-gray-500 text-lg">Curated packages for every type of explorer</p>
          </div>
          {packages.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-64 rounded-2xl bg-gray-200 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packages.slice(0, 3).map((pkg, i) => (
                <PackageCard key={pkg.package_id} pkg={pkg} index={i} />
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <button onClick={() => navigate('/packages')} className="btn-secondary px-6 py-3 inline-flex items-center gap-2">
              View All Packages <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary-600 to-teal-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Explore Sikkim?</h2>
          <p className="text-white/80 text-lg mb-8">Create your account today and start planning your Himalayan adventure.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/signup')} className="px-8 py-3.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-lg">
              Create Free Account
            </button>
            <button onClick={() => navigate('/packages')} className="px-8 py-3.5 bg-white/10 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/20 transition-colors">
              Browse Packages
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
