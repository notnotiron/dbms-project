import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Check, ArrowRight } from 'lucide-react'
import { getPackageImage } from '../../config/images'

export default function PackageCard({ pkg, index = 0 }) {
  const { package_id, destination_id, name, duration_days, price, description, destination_name } = pkg
  const image = getPackageImage(package_id, destination_id)
  const destination = { name: destination_name || pkg.destination?.name }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="card-hover group h-full flex flex-col">
        <div className="relative overflow-hidden h-48">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800' }}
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
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">{description}</p>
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
