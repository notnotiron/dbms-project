import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin, Calendar, Star, ChevronLeft, Zap, Bed,
  HeartPulse, Package, DollarSign, Phone, Check
} from 'lucide-react'
import { destinationService } from '../services/api'
import ReviewCard from '../components/cards/ReviewCard'
import { PageLoader } from '../components/common/LoadingSpinner'
import { useAuth } from '../contexts/AuthContext'
import { getDestinationImage, getPackageImage } from '../config/images'

const tabs = [
  { id: 'overview', label: 'Overview', icon: MapPin },
  { id: 'attractions', label: 'Attractions', icon: Zap },
  { id: 'accommodation', label: 'Stay', icon: Bed },
  { id: 'healthcare', label: 'Healthcare', icon: HeartPulse },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'reviews', label: 'Reviews', icon: Star },
]

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
      ))}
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
    setLoading(true)
    setActiveTab('overview')
    destinationService.getById(id)
      .then(setDestination)
      .catch(() => setError('Destination not found'))
      .finally(() => setLoading(false))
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

  const { attractions = [], accommodations = [], healthcare = [], packages = [], reviews = [], avg_rating, reviews_count } = destination
  const image = getDestinationImage(destination.destination_id)

  const activeTabs = tabs.filter(t => {
    if (t.id === 'attractions') return attractions.length > 0
    if (t.id === 'accommodation') return accommodations.length > 0
    if (t.id === 'healthcare') return healthcare.length > 0
    if (t.id === 'packages') return packages.length > 0
    if (t.id === 'reviews') return true
    return true
  })

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={image} alt={destination.name} className="w-full h-full object-cover"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
          <button onClick={() => navigate(-1)} className="absolute top-6 left-4 md:left-8 flex items-center gap-1.5 text-white/80 hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" /> Back
          </button>
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
              <MapPin className="w-4 h-4" /><span>{destination.district}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">{destination.name}</h1>
            <div className="flex flex-wrap items-center gap-4">
              {avg_rating && (
                <div className="flex items-center gap-2">
                  <Stars rating={avg_rating} />
                  <span className="text-white/80 text-sm">{avg_rating} ({reviews_count} reviews)</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-white/80 text-sm">
                <Calendar className="w-4 h-4 text-teal-300" />
                Best: {destination.best_season}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab bar */}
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
                {tab.id === 'reviews' && reviews_count > 0 && (
                  <span className="ml-1 text-xs text-gray-400">({reviews_count})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h2 className="section-title mb-4">About {destination.name}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">{destination.description || 'Discover the beauty and culture of this incredible destination in Sikkim.'}</p>
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">District</p>
                      <p className="font-semibold text-gray-900">{destination.district}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">Best Season</p>
                      <p className="font-semibold text-gray-900">{destination.best_season}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">Attractions</p>
                      <p className="font-semibold text-gray-900">{attractions.length} listed</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1">Reviews</p>
                      <p className="font-semibold text-gray-900">{reviews_count} travellers</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  {packages.slice(0, 2).map(pkg => (
                    <div key={pkg.package_id} className="card p-4">
                      <p className="font-semibold text-gray-900 mb-1">{pkg.name}</p>
                      <p className="text-xs text-gray-500 mb-3">{pkg.duration_days} days · ₹{Number(pkg.price).toLocaleString()}/person</p>
                      <Link to={`/booking/${pkg.package_id}`} className="btn-primary text-sm block text-center">Book this Package</Link>
                    </div>
                  ))}
                  {packages.length === 0 && (
                    <div className="card p-4 text-center">
                      <Package className="w-8 h-8 text-gray-200 mx-auto mb-2" />
                      <p className="text-sm text-gray-400">No packages yet for this destination</p>
                    </div>
                  )}
                  {user ? (
                    <Link to={`/reviews/${id}`} className="btn-secondary text-sm block text-center py-3">Write a Review</Link>
                  ) : (
                    <Link to="/login" className="btn-secondary text-sm block text-center py-3">Sign in to Review</Link>
                  )}
                </div>
              </div>
            )}

            {/* ATTRACTIONS */}
            {activeTab === 'attractions' && (
              <div>
                <h2 className="section-title mb-2">Attractions</h2>
                <p className="section-subtitle mb-6">Must-see places in {destination.name}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {attractions.map(a => (
                    <div key={a.attraction_id} className="card p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{a.name}</h3>
                        <span className="badge bg-primary-50 text-primary-700 flex-shrink-0 capitalize">{a.type}</span>
                      </div>
                      {a.description && <p className="text-gray-500 text-sm mb-3">{a.description}</p>}
                      <div className="flex items-center gap-1.5 text-sm mt-auto pt-2">
                        <DollarSign className="w-4 h-4 text-teal-500" />
                        <span className="text-gray-700 font-medium">
                          {!a.entry_fee || Number(a.entry_fee) === 0 ? 'Free Entry' : `₹${Number(a.entry_fee).toLocaleString()}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ACCOMMODATION */}
            {activeTab === 'accommodation' && (
              <div>
                <h2 className="section-title mb-2">Where to Stay</h2>
                <p className="section-subtitle mb-6">Accommodation options in {destination.name}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {accommodations.map(a => (
                    <div key={a.accommodation_id} className="card p-5">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="font-semibold text-gray-900">{a.name}</h3>
                        <span className={`badge flex-shrink-0 capitalize ${
                          a.type?.toLowerCase() === 'resort' ? 'bg-purple-50 text-purple-700'
                          : a.type?.toLowerCase() === 'luxury hotel' ? 'bg-amber-50 text-amber-700'
                          : a.type?.toLowerCase() === 'homestay' ? 'bg-green-50 text-green-700'
                          : 'bg-blue-50 text-blue-700'
                        }`}>
                          {a.type}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary-600 text-lg">
                          ₹{Number(a.price_per_night).toLocaleString()}
                          <span className="text-gray-400 text-xs font-normal">/night</span>
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="text-sm font-medium text-gray-700">{Number(a.rating).toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* HEALTHCARE */}
            {activeTab === 'healthcare' && (
              <div>
                <h2 className="section-title mb-2">Healthcare</h2>
                <p className="section-subtitle mb-6">Medical facilities near {destination.name}</p>
                {healthcare.length === 0 ? (
                  <div className="card p-12 text-center">
                    <HeartPulse className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-500">No healthcare facilities listed for this destination</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {healthcare.map(h => (
                      <div key={h.healthcare_id} className="card p-5 flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          h.type?.toLowerCase() === 'hospital' ? 'bg-blue-100' : 'bg-teal-100'
                        }`}>
                          <HeartPulse className={`w-5 h-5 ${h.type?.toLowerCase() === 'hospital' ? 'text-blue-600' : 'text-teal-600'}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-gray-900">{h.name}</h3>
                            <span className={`badge capitalize ${h.type?.toLowerCase() === 'hospital' ? 'bg-blue-50 text-blue-700' : 'bg-teal-50 text-teal-700'}`}>
                              {h.type}
                            </span>
                          </div>
                          {h.contact_number && h.contact_number !== 'NA' && (
                            <p className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
                              <Phone className="w-3.5 h-3.5" /> {h.contact_number}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PACKAGES */}
            {activeTab === 'packages' && (
              <div>
                <h2 className="section-title mb-2">Tour Packages</h2>
                <p className="section-subtitle mb-6">Curated experiences for {destination.name}</p>
                {packages.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-500">No tour packages available for this destination yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {packages.map(pkg => {
                      const pkgImage = getPackageImage(pkg.package_id, pkg.destination_id)
                      return (
                        <div key={pkg.package_id} className="card overflow-hidden">
                          <div className="relative h-36">
                            <img src={pkgImage} alt={pkg.name} className="w-full h-full object-cover"
                              onError={e => { e.target.src = 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800' }} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-2 left-3">
                              <span className="text-white font-bold">₹{Number(pkg.price).toLocaleString()}</span>
                              <span className="text-white/70 text-xs ml-1">/ person</span>
                            </div>
                            <div className="absolute top-2 right-2">
                              <span className="badge bg-primary-600 text-white">{pkg.duration_days}D</span>
                            </div>
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-1">{pkg.name}</h3>
                            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{pkg.description}</p>
                            {user ? (
                              <Link to={`/booking/${pkg.package_id}`} className="btn-primary text-sm block text-center">
                                Book Now
                              </Link>
                            ) : (
                              <Link to="/login" className="btn-secondary text-sm block text-center">
                                Sign in to Book
                              </Link>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* REVIEWS */}
            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="section-title">Reviews</h2>
                    <p className="section-subtitle">{reviews_count} reviews from travellers</p>
                  </div>
                  {user ? (
                    <Link to={`/reviews/${id}`} className="btn-primary text-sm">Write a Review</Link>
                  ) : (
                    <Link to="/login" className="btn-secondary text-sm">Sign in to Review</Link>
                  )}
                </div>
                {reviews.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Star className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-500 mb-4">No reviews yet. Be the first to share your experience!</p>
                    {user
                      ? <Link to={`/reviews/${id}`} className="btn-primary text-sm px-5 py-2.5">Write a Review</Link>
                      : <Link to="/login" className="btn-secondary text-sm px-5 py-2.5">Sign in to Review</Link>
                    }
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {reviews.map(review => <ReviewCard key={review.review_id} review={review} />)}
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
