// =============================================================
//  IMAGE CONFIGURATION — update these URLs anytime
//  Developer: replace any URL with a local file path
//  e.g. '/images/gangtok.jpg' or a CDN URL
//  All images sourced from Wikimedia Commons (CC-licensed)
// =============================================================

// --- DESTINATION IMAGES (keyed by destination_id) ---
export const DESTINATION_IMAGES = {
  1: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Cable_Car_-_Gangtok_Sikkim.jpg/960px-Cable_Car_-_Gangtok_Sikkim.jpg", // Gangtok — iconic cable car over the city
  2: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Panoramic_view_of_large_statue_of_Guru_Padmasambhava_%28Guru_Rinpoche%29m_Namchi.jpg/960px-Panoramic_view_of_large_statue_of_Guru_Padmasambhava_%28Guru_Rinpoche%29m_Namchi.jpg", // Namchi — Samdruptse Guru Padmasambhava statue
  3: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Large_Gautama_Buddha_statue_in_Buddha_Park_of_Ravangla%2C_Sikkim.jpg/960px-Large_Gautama_Buddha_statue_in_Buddha_Park_of_Ravangla%2C_Sikkim.jpg", // Ravangla — Buddha Park
  4: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Sunrise_over_Kangchenjunga.jpg/960px-Sunrise_over_Kangchenjunga.jpg", // Pelling — Kanchenjunga sunrise
  5: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Yuksom_Village.jpg/960px-Yuksom_Village.jpg", // Yuksom — historic village
  6: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg/960px-Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg", // North Sikkim — Gurudongmar Lake
  7: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Zuluk_at_dawn.jpg/960px-Zuluk_at_dawn.jpg", // Zuluk — dawn over the silk route hills
  8: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Singtam_02.jpg/960px-Singtam_02.jpg", // Singtam — town view
};

// --- PACKAGE IMAGES (keyed by package_id) ---
// Falls back to the destination image if set to null
export const PACKAGE_IMAGES = {
  1: null, // Gangtok Sightseeing — uses destination image
  2: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/M.G._Marg%2C_Gangtok_01.jpg/960px-M.G._Marg%2C_Gangtok_01.jpg", // Gangtok Deluxe Tour — MG Marg
  3: null, // Pelling Scenic Tour — uses destination image
  4: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Yumthang_valley%2C_Lachung_Sikkim_India_2012.jpg/960px-Yumthang_valley%2C_Lachung_Sikkim_India_2012.jpg", // North Sikkim Adventure — Yumthang Valley
  5: null, // Yumthang Valley Tour — uses destination image
  6: null, // Namchi Pilgrimage Tour — uses destination image
  7: null, // Silk Route Tour — uses destination image
};

// --- HERO / LANDING PAGE IMAGES ---
export const HERO_IMAGES = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Sunrise_over_Kangchenjunga.jpg/1280px-Sunrise_over_Kangchenjunga.jpg", // Kanchenjunga sunrise from Pelling
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg/1280px-Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg", // Gurudongmar Lake, North Sikkim
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Yumthang_valley%2C_Lachung_Sikkim_India_2012.jpg/1280px-Yumthang_valley%2C_Lachung_Sikkim_India_2012.jpg", // Yumthang Valley
];

// --- FALLBACK IMAGE ---
export const FALLBACK_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/M.G._Marg%2C_Gangtok_01.jpg/960px-M.G._Marg%2C_Gangtok_01.jpg";

// --- HELPERS ---
export function getDestinationImage(destinationId) {
  return DESTINATION_IMAGES[destinationId] || FALLBACK_IMAGE;
}

export function getPackageImage(packageId, destinationId) {
  return (
    PACKAGE_IMAGES[packageId] ||
    DESTINATION_IMAGES[destinationId] ||
    FALLBACK_IMAGE
  );
}
