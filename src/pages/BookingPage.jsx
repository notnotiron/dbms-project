import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarCheck, Users, MapPin, Clock, Check, ChevronLeft, AlertCircle, CheckCircle2, Package, CreditCard } from 'lucide-react'
import { packageService, bookingService } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import { PageLoader } from '../components/common/LoadingSpinner'

const STEPS = ['Package Details', 'Traveller Info', 'Confirm & Pay']

export default function BookingPage() {
  const { packageId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [pkg, setPkg] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [step, setStep] = useState(0)
  const [confirmed, setConfirmed] = useState(false)
  const [booking, setBooking] = useState(null)
  const [form, setForm] = useState({
    number_of_people: 1,
    contact: '',
    special_requests: '',
    travel_date: '',
  })
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const data = await packageService.getById(packageId)
        setPkg(data)
      } catch {
        navigate('/packages')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [packageId])

  const totalPrice = pkg ? pkg.price * form.number_of_people : 0

  const handleConfirm = async () => {
    setError('')
    if (!form.travel_date) { setError('Please select a travel date'); return }
    setSubmitting(true)
    try {
      const result = await bookingService.create({
        user_id: user.user_id,
        package_id: Number(packageId),
        number_of_people: form.number_of_people,
        total_price: totalPrice,
        travel_date: form.travel_date,
        special_requests: form.special_requests,
      })
      setBooking(result)
      setConfirmed(true)
    } catch (err) {
      setError(err.message || 'Booking failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="pt-16"><PageLoader /></div>
  if (!pkg) return null

  if (confirmed) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full text-center"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-500 mb-6">Your adventure is booked. See you in Sikkim!</p>
          <div className="bg-gray-50 rounded-xl p-5 text-left space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Package</span>
              <span className="font-medium text-gray-900">{pkg.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Destination</span>
              <span className="font-medium text-gray-900">{pkg.destination?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">People</span>
              <span className="font-medium text-gray-900">{form.number_of_people}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Travel Date</span>
              <span className="font-medium text-gray-900">{form.travel_date}</span>
            </div>
            <div className="pt-2 border-t border-gray-200 flex justify-between">
              <span className="font-semibold text-gray-900">Total Paid</span>
              <span className="font-bold text-primary-600 text-lg">₹{totalPrice.toLocaleString()}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/dashboard" className="btn-primary flex-1 text-center py-3">
              View My Bookings
            </Link>
            <Link to="/destinations" className="btn-secondary flex-1 text-center py-3">
              Explore More
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 mb-6 transition-colors text-sm">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-1.5 ${i <= step ? 'text-primary-600' : 'text-gray-400'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i < step ? 'bg-primary-600 text-white' : i === step ? 'bg-primary-100 text-primary-700 border-2 border-primary-600' : 'bg-gray-100 text-gray-400'}`}>
                  {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className="text-sm font-medium hidden sm:block">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 ${i < step ? 'bg-primary-600' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="card p-6">
              {step === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Package Details</h2>
                  <div className="flex gap-4 p-4 bg-gray-50 rounded-xl mb-5">
                    <img src={pkg.image} alt={pkg.name} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">{pkg.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5" />{pkg.destination?.name}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5"><Clock className="w-3.5 h-3.5" />{pkg.duration_days} Days</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{pkg.description}</p>
                  {pkg.includes && (
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">What's included:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {pkg.includes.map(item => (
                          <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                            <Check className="w-4 h-4 text-teal-500 flex-shrink-0" /> {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <button onClick={() => setStep(1)} className="btn-primary w-full mt-6 py-3">Continue</button>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Traveller Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Number of Travellers</label>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setForm(p => ({ ...p, number_of_people: Math.max(1, p.number_of_people - 1) }))}
                          className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-700 transition-colors"
                        >−</button>
                        <span className="text-lg font-bold text-gray-900 w-12 text-center">{form.number_of_people}</span>
                        <button
                          onClick={() => setForm(p => ({ ...p, number_of_people: Math.min(20, p.number_of_people + 1) }))}
                          className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-700 transition-colors"
                        >+</button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Travel Date</label>
                      <input
                        type="date"
                        value={form.travel_date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={e => setForm(p => ({ ...p, travel_date: e.target.value }))}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Number</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.contact}
                        onChange={e => setForm(p => ({ ...p, contact: e.target.value }))}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Special Requests (optional)</label>
                      <textarea
                        placeholder="Any dietary requirements, accessibility needs..."
                        rows={3}
                        value={form.special_requests}
                        onChange={e => setForm(p => ({ ...p, special_requests: e.target.value }))}
                        className="input-field resize-none"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button onClick={() => setStep(0)} className="btn-secondary flex-1 py-3">Back</button>
                    <button onClick={() => setStep(2)} className="btn-primary flex-1 py-3">Review Booking</button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Confirm Your Booking</h2>
                  {error && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-700 text-sm mb-4">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
                    </div>
                  )}
                  <div className="space-y-3 bg-gray-50 rounded-xl p-4 mb-5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Package</span>
                      <span className="font-medium">{pkg.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Destination</span>
                      <span className="font-medium">{pkg.destination?.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="font-medium">{pkg.duration_days} Days</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Travellers</span>
                      <span className="font-medium">{form.number_of_people}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Travel Date</span>
                      <span className="font-medium">{form.travel_date || 'Not set'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Price per person</span>
                      <span className="font-medium">₹{pkg.price.toLocaleString()}</span>
                    </div>
                    <div className="pt-2 border-t border-gray-200 flex justify-between">
                      <span className="font-semibold">Total Amount</span>
                      <span className="font-bold text-primary-600 text-lg">₹{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="btn-secondary flex-1 py-3">Back</button>
                    <button
                      onClick={handleConfirm}
                      disabled={submitting}
                      className="btn-primary flex-1 py-3 flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      <CreditCard className="w-4 h-4" />
                      {submitting ? 'Processing...' : 'Confirm & Book'}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="card p-5 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-4 h-4 text-primary-500" /> Booking Summary
              </h3>
              <img src={pkg.image} alt={pkg.name} className="w-full h-36 object-cover rounded-xl mb-4" />
              <p className="font-semibold text-gray-900 text-sm mb-1">{pkg.name}</p>
              <p className="text-xs text-gray-500 mb-4">{pkg.destination?.name} · {pkg.duration_days} Days</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">₹{pkg.price.toLocaleString()} × {form.number_of_people}</span>
                  <span className="font-medium">₹{(pkg.price * form.number_of_people).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-teal-600">
                  <span>No hidden charges</span>
                  <span>₹0</span>
                </div>
                <div className="pt-2 border-t border-gray-200 flex justify-between">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="font-bold text-primary-600 text-base">₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
