// =============================================================
//  API SERVICE — all calls go to the Express backend via /api/*
//  Vite proxies /api/* → localhost:3001
// =============================================================

async function apiFetch(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}

// --- DESTINATIONS ---
export const destinationService = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.search) params.set('search', filters.search)
    if (filters.district) params.set('district', filters.district)
    if (filters.season) params.set('season', filters.season)
    const query = params.toString() ? `?${params}` : ''
    return apiFetch(`/api/destinations${query}`)
  },

  getById: async (id) => {
    return apiFetch(`/api/destinations/${id}`)
  },
}

// --- PACKAGES ---
export const packageService = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.minPrice !== undefined) params.set('minPrice', filters.minPrice)
    if (filters.maxPrice !== undefined) params.set('maxPrice', filters.maxPrice)
    if (filters.minDays !== undefined) params.set('minDays', filters.minDays)
    if (filters.maxDays !== undefined) params.set('maxDays', filters.maxDays)
    if (filters.destinationId) params.set('destinationId', filters.destinationId)
    if (filters.search) params.set('search', filters.search)
    const query = params.toString() ? `?${params}` : ''
    return apiFetch(`/api/packages${query}`)
  },

  getById: async (id) => {
    return apiFetch(`/api/packages/${id}`)
  },
}

// --- BOOKINGS ---
export const bookingService = {
  getByUser: async (userId) => {
    return apiFetch(`/api/bookings/user/${userId}`)
  },

  create: async (data) => {
    return apiFetch('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  cancel: async (bookingId) => {
    return apiFetch(`/api/bookings/${bookingId}/cancel`, { method: 'PUT' })
  },
}

// --- REVIEWS ---
export const reviewService = {
  getByDestination: async (destinationId) => {
    return apiFetch(`/api/reviews/destination/${destinationId}`)
  },

  getByUser: async (userId) => {
    return apiFetch(`/api/reviews/user/${userId}`)
  },

  create: async (data) => {
    return apiFetch('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },
}

// --- AUTH ---
export const authService = {
  login: async (email, password) => {
    return apiFetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },
}
