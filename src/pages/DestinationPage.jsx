import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin, Calendar, Star, ChevronLeft, Zap, Utensils, Bed,
  HeartPulse, Bird, Camera, Music, Package, ExternalLink, DollarSign,
  Phone, Clock, Check
} from 'lucide-react'
import { destinationService } from '../services/api'
import { reviews as allReviews, tourPackages } from '../data/mockData'
import ReviewCard from '../components/cards/ReviewCard'
import { PageLoader } from '../components/common/LoadingSpinner'
import { useAuth } from '../contexts/AuthContext'

const tabs = [
  { id: 'overview', label: 'Overview', icon: MapPin },
  { id: 'attractions', label: 'Attractions', icon: Zap },
  { id: 'sightseeing', label: 'Sightseeing', icon: Camera },
  { id: 'restaurants', label: 'Restaurants', icon: Utensils },
  { id: 'wildlife', label: 'Wildlife', icon: Bird },
  { id: 'accommodation', label: 'Accommodation', icon: Bed },
  { id: 'healthcare', label: 'Healthcare', icon: HeartPulse },
  { id: 'festivals', label: 'Festivals', icon: Music },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'reviews', label: 'Reviews', icon: Star },
]

function RatingStars({ rating, count }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
      ))}
      <span className="text-sm text-gray-500 ml-1">{rating} ({count} reviews)</span>
    </div>
  )
}

export default function DestinationPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [destination, setDestination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const data = await destinationService.getById(id)
        setDestination(data)
      } catch {
        setError('Destination not found')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading) return <div className="pt-16"><PageLoader /></div>
  if (error || !destination) return (
    <div className="pt-16 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500 mb-4">{error || 'Destination not found'}</p>
        <Link to="/destinations" className="btn-primary">Browse Destinations</Link>
      </div>
    </div>
  )

  const destReviews = allReviews.filter(r => r.destination_id === Number(id))
  const destPackages = tourPackages.filter(p => p.destination_id === Number(id))
  const activeTabs = tabs.filter(t => {
    if (t.id === 'attractions') return destination.attractions?.length > 0
    if (t.id === 'sightseeing') return destination.sightseeing?.length > 0
    if (t.id === 'restaurants') return destination.restaurants?.length > 0
    if (t.id === 'wildlife') return destination.wildlife?.length > 0
    if (t.id === 'accommodation') return destination.accommodations?.length > 0
    if (t.id === 'healthcare') return destination.healthcare?.length > 0
    if (t.id === 'festivals') return destination.festivals?.length > 0
    if (t.id === 'packages') return destPackages.length > 0
    if (t.id === 'reviews') return destReviews.length > 0
    return true
  })

  return (
    <div className="pt-16">
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
          <button
            onClick={() => navigate(-1)}
            className="absolute top-6 left-4 md:left-8 flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" /> Back
          </button>
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span>{destination.district}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">{destination.name}</h1>
            <div className="flex flex-wrap items-center gap-4">
              <RatingStars rating={destination.rating} count={destination.reviews_count} />
              <div className="flex items-center gap-1.5 text-white/80 text-sm">
                <Calendar className="w-4 h-4 text-teal-300" />
                Best: {destination.best_season}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto scrollbar-none py-2">
            {activeTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h2 className="section-title mb-4">About {destination.name}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">{destination.description}</p>
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">Location</p>
                      <p className="font-semibold text-gray-900">{destination.district}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">Best Season</p>
                      <p className="font-semibold text-gray-900">{destination.best_season}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">Rating</p>
                      <p className="font-semibold text-gray-900">{destination.rating} / 5</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">Reviews</p>
                      <p className="font-semibold text-gray-900">{destination.reviews_count}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  {destPackages.slice(0, 2).map(pkg => (
                    <div key={pkg.package_id} className="card p-4">
                      <p className="font-semibold text-gray-900 mb-1">{pkg.name}</p>
                      <p className="text-xs text-gray-500 mb-3">{pkg.duration_days} days · ₹{pkg.price.toLocaleString()}/person</p>
                      <Link to={`/booking/${pkg.package_id}`} className="btn-primary text-sm block text-center">
                        Book this Package
                      </Link>
                    </div>
                  ))}
                  {user && (
                    <Link to={`/reviews/${id}`} className="btn-secondary text-sm block text-center py-3">
                      Write a Review
                    </Link>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'attractions' && (
              <div>
                <h2 className="section-title mb-2">Attractions</h2>
                <p className="section-subtitle mb-6">Must-see places in {destination.name}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {destination.attractions?.map((a) => (
                    <div key={a.attraction_id} className="card p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{a.name}</h3>
                        <span className="badge bg-primary-50 text-primary-700 flex-shrink-0">{a.type}</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-3">{a.description}</p>
                      <div className="flex items-center gap-1.5 text-sm">
                        <DollarSign className="w-4 h-4 text-teal-500" />
                        <span className="text-gray-700 font-medium">
                          {a.entry_fee === 0 ? 'Free Entry' : `₹${a.entry_fee}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'sightseeing' && (
              <div>
                <h2 className="section-title mb-2">Sightseeing</h2>
                <p className="section-subtitle mb-6">Popular spots to visit</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {destination.sightseeing?.map((s) => (
                    <div key={s.site_id} className="card p-5">
                      <h3 className="font-semibold text-gray-900 mb-2">{s.name}</h3>
                      <p className="text-gray-500 text-sm mb-3">{s.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-blue-500" />{s.timings}</span>
                        <span className="flex items-center gap-1.5">
                          <DollarSign className="w-3.5 h-3.5 text-teal-500" />
                          {s.entry_fee === 0 ? 'Free' : `₹${s.entry_fee}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'restaurants' && (
              <div>
                <h2 className="section-title mb-2">Restaurants</h2>
                <p className="section-subtitle mb-6">Local dining experiences</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {destination.restaurants?.map((r) => (
                    <div key={r.restaurant_id} className="card p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{r.name}</h3>
                        <span className="badge bg-orange-50 text-orange-700">{r.cuisine_type}</span>
                      </div>
                      <div className="flex items-center justify-between mt-3 text-sm">
                        <span className="text-gray-600">Avg: ₹{r.avg_cost} for 2</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="font-medium text-gray-700">{r.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wildlife' && (
              <div>
                <h2 className="section-title mb-2">Wildlife</h2>
                <p className="section-subtitle mb-6">Flora and fauna of the region</p>
                {destination.wildlife?.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Bird className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-500">Wildlife information not available for this destination</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {destination.wildlife?.map((w) => (
                      <div key={w.wildlife_id} className="card p-5 flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                          <Bird className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{w.name}</h3>
                          <p className="text-gray-500 text-sm">{w.sanctuary_name}</p>
                          <p className="text-xs text-teal-600 mt-1">Best time: {w.best_time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'accommodation' && (
              <div>
                <h2 className="section-title mb-2">Accommodation</h2>
                <p className="section-subtitle mb-6">Where to stay in {destination.name}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {destination.accommodations?.map((a) => (
                    <div key={a.accommodation_id} className="card p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{a.name}</h3>
                        <span className={`badge ${a.type === 'resort' ? 'bg-purple-50 text-purple-700' : a.type === 'hotel' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'}`}>
                          {a.type.charAt(0).toUpperCase() + a.type.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="font-bold text-primary-600 text-lg">₹{a.price_per_night.toLocaleString()}<span className="text-gray-400 text-xs font-normal">/night</span></span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="text-sm font-medium text-gray-700">{a.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'healthcare' && (
              <div>
                <h2 className="section-title mb-2">Healthcare</h2>
                <p className="section-subtitle mb-6">Medical facilities available</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {destination.healthcare?.map((h) => (
                    <div key={h.healthcare_id} className="card p-5 flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${h.emergency_available ? 'bg-red-100' : 'bg-blue-100'}`}>
                        <HeartPulse className={`w-5 h-5 ${h.emergency_available ? 'text-red-600' : 'text-blue-600'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-gray-900">{h.name}</h3>
                          <span className={`badge ${h.type === 'hospital' ? 'bg-blue-50 text-blue-700' : 'bg-teal-50 text-teal-700'}`}>
                            {h.type.charAt(0).toUpperCase() + h.type.slice(1)}
                          </span>
                        </div>
                        <p className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
                          <Phone className="w-3.5 h-3.5" /> {h.contact_number}
                        </p>
                        {h.emergency_available && (
                          <span className="inline-flex items-center gap-1 text-xs text-red-600 font-medium mt-1">
                            <Check className="w-3 h-3" /> 24/7 Emergency
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'festivals' && (
              <div>
                <h2 className="section-title mb-2">Festivals & Events</h2>
                <p className="section-subtitle mb-6">Cultural celebrations throughout the year</p>
                {destination.festivals?.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Music className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-500">No festivals listed for this destination</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {destination.festivals?.map((f) => (
                      <div key={f.festival_id} className="card p-5">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900">{f.name}</h3>
                          <span className="badge bg-amber-50 text-amber-700">{f.season}</span>
                        </div>
                        <p className="text-gray-500 text-sm mb-3">{f.description}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {f.start_date} – {f.end_date}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'packages' && (
              <div>
                <h2 className="section-title mb-2">Tour Packages</h2>
                <p className="section-subtitle mb-6">Curated experiences for {destination.name}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {destPackages.map((pkg) => (
                    <div key={pkg.package_id} className="card p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{pkg.name}</h3>
                        <span className="badge bg-primary-50 text-primary-700">{pkg.duration_days}D</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-3">{pkg.description}</p>
                      {pkg.includes && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {pkg.includes.map(item => (
                            <span key={item} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Check className="w-3 h-3 text-teal-500" />{item}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary-600 text-lg">₹{pkg.price.toLocaleString()}</span>
                        <Link to={`/booking/${pkg.package_id}`} className="btn-primary text-sm px-3 py-1.5">
                          Book Now
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="section-title">Reviews</h2>
                    <p className="section-subtitle">{destReviews.length} reviews from travellers</p>
                  </div>
                  {user && (
                    <Link to={`/reviews/${id}`} className="btn-primary text-sm">Write a Review</Link>
                  )}
                </div>
                {destReviews.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Star className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-500 mb-4">No reviews yet. Be the first!</p>
                    {user && <Link to={`/reviews/${id}`} className="btn-primary text-sm px-5 py-2.5">Write a Review</Link>}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {destReviews.map(review => <ReviewCard key={review.review_id} review={review} />)}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
