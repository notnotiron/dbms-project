import axios from 'axios'
import {
  destinations, attractions, accommodations, restaurants,
  healthcare, wildlife, festivals, sightseeing, tourPackages,
  reviews, users, bookings,
} from '../data/mockData'

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

export const destinationService = {
  getAll: async (filters = {}) => {
    await delay()
    let result = [...destinations]
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(d => d.name.toLowerCase().includes(q) || d.district.toLowerCase().includes(q))
    }
    if (filters.season) {
      result = result.filter(d => d.best_season.toLowerCase().includes(filters.season.toLowerCase()))
    }
    if (filters.district) {
      result = result.filter(d => d.district === filters.district)
    }
    return result
  },

  getById: async (id) => {
    await delay()
    const dest = destinations.find(d => d.destination_id === Number(id))
    if (!dest) throw new Error('Destination not found')
    return {
      ...dest,
      attractions: attractions[id] || [],
      accommodations: accommodations[id] || [],
      restaurants: restaurants[id] || [],
      healthcare: healthcare[id] || [],
      wildlife: wildlife[id] || [],
      festivals: festivals.filter(f => f.destination_id === Number(id)),
      sightseeing: sightseeing[id] || [],
    }
  },

  create: async (data) => {
    await delay()
    return { ...data, destination_id: Date.now() }
  },

  update: async (id, data) => {
    await delay()
    return { ...data, destination_id: id }
  },

  delete: async (id) => {
    await delay()
    return { success: true }
  },
}

export const packageService = {
  getAll: async (filters = {}) => {
    await delay()
    let result = [...tourPackages]
    if (filters.minPrice !== undefined) result = result.filter(p => p.price >= filters.minPrice)
    if (filters.maxPrice !== undefined) result = result.filter(p => p.price <= filters.maxPrice)
    if (filters.minDays !== undefined) result = result.filter(p => p.duration_days >= filters.minDays)
    if (filters.maxDays !== undefined) result = result.filter(p => p.duration_days <= filters.maxDays)
    if (filters.destinationId) result = result.filter(p => p.destination_id === Number(filters.destinationId))
    return result
  },

  getById: async (id) => {
    await delay()
    const pkg = tourPackages.find(p => p.package_id === Number(id))
    if (!pkg) throw new Error('Package not found')
    const dest = destinations.find(d => d.destination_id === pkg.destination_id)
    return { ...pkg, destination: dest }
  },

  create: async (data) => {
    await delay()
    return { ...data, package_id: Date.now() }
  },
}

export const bookingService = {
  getAll: async (userId) => {
    await delay()
    return bookings.filter(b => b.user_id === userId)
  },

  create: async (data) => {
    await delay()
    const pkg = tourPackages.find(p => p.package_id === Number(data.package_id))
    const dest = destinations.find(d => d.destination_id === pkg?.destination_id)
    return {
      ...data,
      booking_id: Date.now(),
      booking_date: new Date().toISOString().split('T')[0],
      total_price: (pkg?.price || 0) * data.number_of_people,
      status: 'confirmed',
      package_name: pkg?.name || '',
      destination: dest?.name || '',
    }
  },

  cancel: async (bookingId) => {
    await delay()
    return { success: true }
  },
}

export const reviewService = {
  getByDestination: async (destinationId) => {
    await delay()
    return reviews.filter(r => r.destination_id === Number(destinationId))
  },

  getByUser: async (userId) => {
    await delay()
    return reviews.filter(r => r.user_id === userId)
  },

  create: async (data) => {
    await delay()
    return {
      ...data,
      review_id: Date.now(),
      review_date: new Date().toISOString().split('T')[0],
    }
  },
}

export const authService = {
  login: async (email, password) => {
    await delay(600)
    const user = users.find(u => u.email === email && u.password === password)
    if (!user) throw new Error('Invalid credentials')
    const { password: _, ...safeUser } = user
    return safeUser
  },

  signup: async (name, email, password) => {
    await delay(600)
    if (users.find(u => u.email === email)) throw new Error('Email already in use')
    const newUser = { user_id: Date.now(), name, email, role: 'user' }
    return newUser
  },
}
