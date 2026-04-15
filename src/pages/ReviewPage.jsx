import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ChevronLeft, Send, CheckCircle2, AlertCircle, MapPin } from 'lucide-react'
import { reviewService, destinationService } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import ReviewCard from '../components/cards/ReviewCard'
import { PageLoader } from '../components/common/LoadingSpinner'
import { getDestinationImage } from '../config/images'

export default function ReviewPage() {
  const { destinationId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [destination, setDestination] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ rating: 0, comment: '' })
  const [hoveredStar, setHoveredStar] = useState(0)

  useEffect(() => {
    Promise.all([
      destinationService.getById(destinationId),
      reviewService.getByDestination(destinationId),
    ])
      .then(([dest, revs]) => { setDestination(dest); setReviews(revs) })
      .catch(() => navigate('/destinations'))
      .finally(() => setLoading(false))
  }, [destinationId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.rating === 0) { setError('Please select a rating'); return }
    if (!form.comment.trim()) { setError('Please write a review comment'); return }
    setSubmitting(true)
    try {
      const result = await reviewService.create({
        user_id: user.user_id,
        destination_id: Number(destinationId),
        rating: form.rating,
        comment: form.comment,
      })
      if (result.success) {
        setReviews(prev => [result.review, ...prev])
        setSubmitted(true)
      } else {
        setError(result.error || 'Failed to submit review')
      }
    } catch (err) {
      setError(err.message || 'Failed to submit review')
    } finally {
      setSubmitting(false)
    }
  }

  const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent']
  const destImage = destination ? getDestinationImage(destination.destination_id) : null

  if (loading) return <div className="pt-16"><PageLoader /></div>

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 mb-6 transition-colors text-sm">
          <ChevronLeft className="w-4 h-4" /> Back to {destination?.name}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-6 text-center">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Review Submitted!</h3>
                <p className="text-gray-500 text-sm mb-5">Thank you for sharing your experience.</p>
                <div className="flex flex-col gap-2">
                  <Link to={`/destinations/${destinationId}`} className="btn-primary text-sm text-center py-2.5">
                    Back to Destination
                  </Link>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ rating: 0, comment: '' }) }}
                    className="btn-secondary text-sm py-2.5"
                  >
                    Write Another
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="card p-6">
                <div className="mb-4">
                  <h2 className="font-bold text-gray-900 text-lg">Review {destination?.name}</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Share your travel experience</p>
                </div>

                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-700 text-sm mb-4">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating</label>
                    <div className="flex items-center gap-1.5 mb-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setForm(p => ({ ...p, rating: star }))}
                          onMouseEnter={() => setHoveredStar(star)}
                          onMouseLeave={() => setHoveredStar(0)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star className={`w-8 h-8 transition-colors ${
                            star <= (hoveredStar || form.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'
                          }`} />
                        </button>
                      ))}
                    </div>
                    {(form.rating > 0 || hoveredStar > 0) && (
                      <p className="text-sm font-medium text-amber-600">{ratingLabels[hoveredStar || form.rating]}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Review</label>
                    <textarea
                      rows={5}
                      placeholder="Tell others about your experience in this destination..."
                      value={form.comment}
                      onChange={e => setForm(p => ({ ...p, comment: e.target.value }))}
                      className="input-field resize-none"
                      maxLength={500}
                      required
                    />
                    <p className="text-xs text-gray-400 mt-1">{form.comment.length}/500 characters</p>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting || form.rating === 0}
                    className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            )}

            {destination && (
              <div className="card mt-4 overflow-hidden">
                <img
                  src={destImage}
                  alt={destination.name}
                  className="w-full h-32 object-cover"
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800' }}
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{destination.name}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />{destination.district}
                  </p>
                  {destination.avg_rating && (
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="font-medium text-sm text-gray-700">{destination.avg_rating}</span>
                      <span className="text-xs text-gray-400">({destination.reviews_count} reviews)</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-lg">
                All Reviews <span className="text-gray-400 font-normal text-base">({reviews.length})</span>
              </h2>
            </div>
            {reviews.length === 0 ? (
              <div className="card p-12 text-center">
                <Star className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500">No reviews yet. Be the first to review!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review, i) => (
                  <motion.div
                    key={review.review_id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <ReviewCard review={review} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
