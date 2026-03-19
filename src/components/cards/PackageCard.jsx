import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, DollarSign, MapPin, Check, ArrowRight } from 'lucide-react'
import { destinations } from '../../data/mockData'

export default function PackageCard({ pkg, index = 0 }) {
  const { package_id, destination_id, name, duration_days, price, description, includes, image } = pkg
  const destination = destinations.find(d => d.destination_id === destination_id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="card-hover group h-full flex flex-col">
        <div className="relative overflow-hidden h-48">
          <img
            src={image || destination?.image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3">
            <span className="text-white font-bold text-xl">₹{price.toLocaleString()}</span>
            <span className="text-white/70 text-xs ml-1">/ person</span>
          </div>
          <div className="absolute top-3 left-3">
            <span className="badge bg-primary-600 text-white">{duration_days} Days</span>
          </div>
        </div>
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-start gap-1.5 mb-1">
            <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
            <span className="text-xs text-gray-500">{destination?.name}</span>
          </div>
          <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-primary-600 transition-colors">{name}</h3>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-3 flex-1">{description}</p>
          {includes && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {includes.slice(0, 3).map((item) => (
                <div key={item} className="flex items-center gap-1 text-xs text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
                  <Check className="w-3 h-3" />
                  <span>{item}</span>
                </div>
              ))}
              {includes.length > 3 && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">+{includes.length - 3} more</span>
              )}
            </div>
          )}
          <Link
            to={`/booking/${package_id}`}
            className="btn-primary text-center text-sm flex items-center justify-center gap-1.5 group-hover:gap-2.5 transition-all"
          >
            Book Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
