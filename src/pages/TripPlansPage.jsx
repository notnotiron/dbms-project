import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, MapPin, X } from 'lucide-react'
import { packageService, destinationService } from '../services/api'
import PackageCard from '../components/cards/PackageCard'
import DestinationCard from '../components/cards/DestinationCard'
import { PageLoader } from '../components/common/LoadingSpinner'

const DURATION_OPTIONS = [
  { label: 'Any Duration', min: 0, max: 99 },
  { label: '1–3 Days', min: 1, max: 3 },
  { label: '4–5 Days', min: 4, max: 5 },
  { label: '6+ Days', min: 6, max: 99 },
]

const PRICE_OPTIONS = [
  { label: 'Any Price', min: 0, max: 999999 },
  { label: 'Under ₹10,000', min: 0, max: 9999 },
  { label: '₹10,000–₹20,000', min: 10000, max: 20000 },
  { label: 'Above ₹20,000', min: 20001, max: 999999 },
]

export default function TripPlansPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const isDestinationsPage = !window.location.pathname.includes('packages')

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [durationFilter, setDurationFilter] = useState(0)
  const [priceFilter, setPriceFilter] = useState(0)
  const [districtFilter, setDistrictFilter] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        if (isDestinationsPage) {
          const data = await destinationService.getAll({ search, season: searchParams.get('season') || '' })
          setItems(data)
        } else {
          const selected = PRICE_OPTIONS[priceFilter]
          const dur = DURATION_OPTIONS[durationFilter]
          const data = await packageService.getAll({
            minPrice: selected.min,
            maxPrice: selected.max,
            minDays: dur.min,
            maxDays: dur.max,
          })
          setItems(data)
        }
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [search, priceFilter, durationFilter, districtFilter])

  const filtered = isDestinationsPage && districtFilter
    ? items.filter(d => d.district === districtFilter)
    : items

  const districts = [...new Set(items.map(d => d.district).filter(Boolean))]

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            {isDestinationsPage ? 'Explore Destinations' : 'Tour Packages'}
          </h1>
          <p className="text-gray-500">
            {isDestinationsPage
              ? 'Discover the most beautiful corners of Sikkim'
              : 'Curated packages for every type of explorer'}
          </p>

          <div className="mt-6 flex gap-3 flex-wrap">
            <div className="relative flex-1 min-w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={isDestinationsPage ? 'Search destinations...' : 'Search packages...'}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-9"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {!isDestinationsPage && (
              <>
                <select
                  value={durationFilter}
                  onChange={e => setDurationFilter(Number(e.target.value))}
                  className="input-field w-auto cursor-pointer"
                >
                  {DURATION_OPTIONS.map((opt, i) => (
                    <option key={opt.label} value={i}>{opt.label}</option>
                  ))}
                </select>
                <select
                  value={priceFilter}
                  onChange={e => setPriceFilter(Number(e.target.value))}
                  className="input-field w-auto cursor-pointer"
                >
                  {PRICE_OPTIONS.map((opt, i) => (
                    <option key={opt.label} value={i}>{opt.label}</option>
                  ))}
                </select>
              </>
            )}
            {isDestinationsPage && districts.length > 0 && (
              <select
                value={districtFilter}
                onChange={e => setDistrictFilter(e.target.value)}
                className="input-field w-auto cursor-pointer"
              >
                <option value="">All Districts</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <PageLoader />
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <MapPin className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No results found for your search</p>
            <button
              onClick={() => { setSearch(''); setDurationFilter(0); setPriceFilter(0); setDistrictFilter('') }}
              className="mt-4 btn-secondary px-5 py-2.5 text-sm"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-6">
              Showing <span className="font-semibold text-gray-900">{filtered.length}</span> results
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {isDestinationsPage
                ? filtered.map((dest, i) => <DestinationCard key={dest.destination_id} destination={dest} index={i} />)
                : filtered.map((pkg, i) => <PackageCard key={pkg.package_id} pkg={pkg} index={i} />)
              }
            </div>
          </>
        )}
      </div>
    </div>
  )
}
