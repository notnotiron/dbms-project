import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Star, Calendar, ArrowRight } from 'lucide-react'
import { getDestinationImage } from '../../config/images'

export default function DestinationCard({ destination, index = 0 }) {
  const { destination_id, name, district, description, best_season, avg_rating } = destination
  const image = getDestinationImage(destination_id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/destinations/${destination_id}`} className="card-hover group block h-full">
        <div className="relative overflow-hidden h-52">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-white/80" />
              <span className="text-white/90 text-xs font-medium">{district}</span>
            </div>
          </div>
          {avg_rating && (
            <div className="absolute top-3 right-3">
              <div className="flex items-center gap-1 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span className="text-xs font-semibold text-gray-700">{avg_rating}</span>
              </div>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-primary-600 transition-colors">{name}</h3>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-3">{description || 'Explore the beauty of this destination.'}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Calendar className="w-3.5 h-3.5 text-teal-500" />
              <span>{best_season}</span>
            </div>
            <div className="flex items-center gap-1 text-primary-600 text-xs font-medium group-hover:gap-2 transition-all">
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
