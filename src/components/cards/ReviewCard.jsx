import React from 'react'
import { Star, User } from 'lucide-react'

export default function ReviewCard({ review }) {
  const { user_name, rating, comment, review_date } = review

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-card">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
          <span className="text-primary-700 font-semibold text-sm">{user_name?.charAt(0) || '?'}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-sm">{user_name}</p>
          <p className="text-xs text-gray-400">{new Date(review_date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
          ))}
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{comment}</p>
    </div>
  )
}
