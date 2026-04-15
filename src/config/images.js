// =============================================================
//  IMAGE CONFIGURATION — update these URLs anytime
//  Developer: replace any Unsplash URL with a local file path
//  e.g. '/images/gangtok.jpg' or a CDN URL
// =============================================================

// --- DESTINATION IMAGES (keyed by destination_id) ---
export const DESTINATION_IMAGES = {
  1: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', // Gangtok
  2: 'https://images.unsplash.com/photo-1604999565976-8913ad2ddb7c?w=800', // Namchi
  3: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800', // Ravangla
  4: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', // Pelling
  5: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', // Yuksom
  6: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800', // North Sikkim
  7: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800', // Zuluk
  8: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800', // Singtam
}

// --- PACKAGE IMAGES (keyed by package_id) ---
// Falls back to the destination image if not set — set to null to use fallback
export const PACKAGE_IMAGES = {
  1: null, // Gangtok Sightseeing — uses destination image
  2: null, // Gangtok Deluxe Tour
  3: null, // Pelling Scenic Tour
  4: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', // North Sikkim Adventure
  5: null, // Yumthang Valley Tour
  6: null, // Namchi Pilgrimage Tour
  7: null, // Silk Route Tour
}

// --- HERO / LANDING PAGE IMAGES ---
export const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600',
  'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1600',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600',
]

// --- FALLBACK IMAGE (used when no image is configured) ---
export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800'

// --- HELPERS ---
export function getDestinationImage(destinationId) {
  return DESTINATION_IMAGES[destinationId] || FALLBACK_IMAGE
}

export function getPackageImage(packageId, destinationId) {
  return PACKAGE_IMAGES[packageId] || DESTINATION_IMAGES[destinationId] || FALLBACK_IMAGE
}
