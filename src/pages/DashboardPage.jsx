import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarCheck, Star, MapPin, Package, Clock, CheckCircle, XCircle, AlertCircle, Plus, Compass } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { bookingService, reviewService, destinationService } from '../services/api'
import { PageLoader } from '../components/common/LoadingSpinner'
import { getDestinationImage } from '../config/images'

const STATUS_STYLES = {
  confirmed: 'bg-green-50 text-green-700 border border-green-100',
  pending: 'bg-amber-50 text-amber-700 border border-amber-100',
  completed: 'bg-blue-50 text-blue-700 border border-blue-100',
  cancelled: 'bg-red-50 text-red-700 border border-red-100',
}
const STATUS_ICONS = { confirmed: CheckCircle, pending: AlertCircle, completed: CheckCircle, cancelled: XCircle }

export default function DashboardPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [reviews, setReviews] = useState([])
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('bookings')

  useEffect(() => {
    Promise.all([
      bookingService.getByUser(user.user_id),
      reviewService.getByUser(user.user_id),
      destinationService.getAll(),
    ])
      .then(([b, r, d]) => { setBookings(b); setReviews(r); setDestinations(d) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user.user_id])

  const recommended = destinations.slice(0, 4)

  if (loading) return <div className="pt-16"><PageLoader /></div>

  return (
    <div className="pt-16 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center">
              <span className="text-primary-700 font-bold text-xl">{user.name?.charAt(0)}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user.name?.split(' ')[0]}!</h1>
              <p className="text-gray-500 text-sm">{user.email} · {user.role}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'Total Bookings', value: bookings.length, icon: CalendarCheck, color: 'blue' },
              { label: 'Reviews Written', value: reviews.length, icon: Star, color: 'amber' },
              { label: 'Destinations Visited', value: new Set(reviews.map(r => r.destination_id)).size, icon: MapPin, color: 'teal' },
              { label: 'Active Packages', value: bookings.filter(b => b.status === 'confirmed').length, icon: Package, color: 'purple' },
            ].map(stat => (
              <div key={stat.label} className="bg-gray-50 rounded-xl p-4">
                <div className={`w-8 h-8 rounded-lg bg-${stat.color}-100 flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-4 h-4 text-${stat.color}-600`} />
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="flex gap-1 mb-6 bg-gray-100 rounded-xl p-1 w-fit">
              {['bookings', 'reviews'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab} ({tab === 'bookings' ? bookings.length : reviews.length})
                </button>
              ))}
            </div>

            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {bookings.length === 0 ? (
                  <div className="card p-12 text-center">
                    <CalendarCheck className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">No bookings yet. Start exploring Sikkim!</p>
                    <Link to="/packages" className="btn-primary px-5 py-2.5 inline-flex items-center gap-2 text-sm">
                      <Plus className="w-4 h-4" /> Browse Packages
                    </Link>
                  </div>
                ) : (
                  bookings.map((b, i) => {
                    const StatusIcon = STATUS_ICONS[b.status] || CheckCircle
                    return (
                      <motion.div
                        key={b.booking_id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="card p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900">{b.package_name}</h3>
                            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />{b.destination_name}
                              </span>
                              <span className="flex items-center gap-1">
                                <Package className="w-3.5 h-3.5" />{b.number_of_people} {b.number_of_people === 1 ? 'person' : 'people'}
                              </span>
                              {b.duration_days && (
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />{b.duration_days} days
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                              Booked: {new Date(b.booking_date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="font-bold text-gray-900">₹{Number(b.total_price).toLocaleString()}</p>
                            <span className={`inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[b.status] || STATUS_STYLES.confirmed}`}>
                              <StatusIcon className="w-3 h-3" />
                              {b.status?.charAt(0).toUpperCase() + b.status?.slice(1)}
                            </span>
                          </div>
                        </div>
                        {b.destination_id && (
                          <div className="mt-3 pt-3 border-t border-gray-50 flex gap-2">
                            <Link to={`/destinations/${b.destination_id}`} className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                              View Destination →
                            </Link>
                            <Link to={`/reviews/${b.destination_id}`} className="text-xs text-gray-500 hover:text-gray-700 font-medium">
                              Write Review
                            </Link>
                          </div>
                        )}
                      </motion.div>
                    )
                  })
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Star className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-500">No reviews yet. Share your travel experiences!</p>
                  </div>
                ) : (
                  reviews.map((r, i) => (
                    <motion.div
                      key={r.review_id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="card p-5"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-3.5 h-3.5 text-primary-500" />
                        <span className="font-semibold text-gray-900 text-sm">{r.destination_name}</span>
                        <div className="flex items-center gap-0.5 ml-auto">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star key={idx} className={`w-3 h-3 ${idx < r.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{r.comment}</p>
                      <p className="text-gray-400 text-xs mt-2">
                        {new Date(r.review_date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Sidebar: recommended destinations */}
          <div>
            <div className="card">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-primary-500" /> Explore Destinations
                </h2>
              </div>
              <div className="divide-y divide-gray-50">
                {recommended.map(dest => (
                  <Link
                    key={dest.destination_id}
                    to={`/destinations/${dest.destination_id}`}
                    className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
                  >
                    <img
                      src={getDestinationImage(dest.destination_id)}
                      alt={dest.name}
                      className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                      onError={e => { e.target.src = 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm">{dest.name}</p>
                      <p className="text-gray-400 text-xs flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />{dest.district}
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">{dest.best_season}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="p-4">
                <Link to="/destinations" className="btn-secondary text-sm w-full text-center block py-2.5">
                  View All Destinations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
