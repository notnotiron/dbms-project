export const destinations = [
  {
    destination_id: 1,
    name: 'Gangtok',
    district: 'East Sikkim',
    description: 'The vibrant capital city of Sikkim, perched at 1,650m. Gangtok blends modernity with Tibetan-Buddhist heritage, featuring stunning views of Kanchenjunga, ancient monasteries, and a lively local market scene.',
    best_season: 'September – November',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    rating: 4.5,
    reviews_count: 128,
    location: 'East Sikkim',
  },
  {
    destination_id: 2,
    name: 'Pelling',
    district: 'West Sikkim',
    description: 'A tranquil hill town offering the closest and most panoramic views of Kanchenjunga. Known for ancient monasteries, the Skywalk glass bridge, and serene atmosphere.',
    best_season: 'October – December',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    rating: 4.7,
    reviews_count: 95,
    location: 'West Sikkim',
  },
  {
    destination_id: 3,
    name: 'Nathula Pass',
    district: 'East Sikkim',
    description: 'A high-altitude mountain pass at 4,310m on the ancient Silk Road. Offers spectacular views of snow-capped peaks and the historic Indo-China border crossing.',
    best_season: 'May – September',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
    rating: 4.6,
    reviews_count: 87,
    location: 'East Sikkim',
  },
  {
    destination_id: 4,
    name: 'Tsomgo Lake',
    district: 'East Sikkim',
    description: 'A glacial lake at 3,753m surrounded by steep mountains, considered sacred by locals. The lake changes colour with the seasons and freezes in winter.',
    best_season: 'March – May',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
    rating: 4.8,
    reviews_count: 112,
    location: 'East Sikkim',
  },
  {
    destination_id: 5,
    name: 'Lachung',
    district: 'North Sikkim',
    description: 'A picturesque village surrounded by rhododendron forests and glacial rivers. Gateway to Yumthang Valley and Zero Point, offering breathtaking high-altitude landscapes.',
    best_season: 'April – June',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    rating: 4.9,
    reviews_count: 74,
    location: 'North Sikkim',
  },
  {
    destination_id: 6,
    name: 'Ravangla',
    district: 'South Sikkim',
    description: 'A serene hill town surrounded by dense forests and tea plantations. Home to the 130-ft Buddha Park and offering stunning views of the Himalayan range.',
    best_season: 'October – November',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
    rating: 4.4,
    reviews_count: 63,
    location: 'South Sikkim',
  },
  {
    destination_id: 7,
    name: 'Yuksom',
    district: 'West Sikkim',
    description: 'The first capital of Sikkim and the gateway to Kanchenjunga National Park. A historic town ideal for trekkers heading to Goecha La.',
    best_season: 'October – November',
    image: 'https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=800',
    rating: 4.6,
    reviews_count: 58,
    location: 'West Sikkim',
  },
  {
    destination_id: 8,
    name: 'Yumthang Valley',
    district: 'North Sikkim',
    description: 'Known as the Valley of Flowers, this high-altitude valley blooms with thousands of rhododendrons from March to June. A paradise for nature lovers.',
    best_season: 'April – June',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
    rating: 4.9,
    reviews_count: 102,
    location: 'North Sikkim',
  },
]

export const attractions = {
  1: [
    { attraction_id: 1, name: 'Rumtek Monastery', type: 'Religious', description: 'One of the largest and most significant monasteries in Sikkim', entry_fee: 50 },
    { attraction_id: 2, name: 'MG Marg', type: 'Cultural', description: 'Pedestrian street lined with shops, cafes, and cultural spaces', entry_fee: 0 },
    { attraction_id: 3, name: 'Ganesh Tok', type: 'Temple', description: 'Hilltop temple with panoramic city views', entry_fee: 30 },
    { attraction_id: 4, name: 'Tashi Viewpoint', type: 'Scenic View', description: 'Best viewpoint for Kanchenjunga from Gangtok', entry_fee: 0 },
  ],
  2: [
    { attraction_id: 5, name: 'Pemayangtse Monastery', type: 'Religious', description: '17th-century Buddhist monastery with rare murals', entry_fee: 75 },
    { attraction_id: 6, name: 'Kanchenjunga Skywalk', type: 'Adventure', description: 'Glass-floored bridge with mountain panoramas', entry_fee: 200 },
    { attraction_id: 7, name: 'Rabdentse Ruins', type: 'Historical', description: 'Ruins of the second capital of Sikkim', entry_fee: 50 },
  ],
  3: [
    { attraction_id: 8, name: 'Indo-China Border', type: 'Historical', description: 'Famous border crossing on the ancient Silk Road', entry_fee: 200 },
    { attraction_id: 9, name: 'Mountain Pass Trek', type: 'Adventure', description: 'Trek through high-altitude mountain terrain', entry_fee: 300 },
  ],
  4: [
    { attraction_id: 10, name: 'Lake Viewpoint', type: 'Scenic View', description: 'Best spot to photograph the glacial lake', entry_fee: 0 },
    { attraction_id: 11, name: 'Yak Safari', type: 'Adventure', description: 'Ride traditional yaks around the lake shore', entry_fee: 500 },
  ],
  5: [
    { attraction_id: 12, name: 'Yumthang Valley', type: 'Natural', description: 'Valley of Flowers with rhododendron blooms', entry_fee: 150 },
    { attraction_id: 13, name: 'Zero Point', type: 'Scenic View', description: 'Last inhabited point at 4,800m altitude', entry_fee: 250 },
  ],
  6: [
    { attraction_id: 14, name: 'Buddha Park', type: 'Religious', description: '130-ft statue of Buddha Maitreya amid lush gardens', entry_fee: 100 },
    { attraction_id: 15, name: 'Rayong Monastery', type: 'Religious', description: 'Ancient monastery with traditional frescoes', entry_fee: 50 },
  ],
  7: [
    { attraction_id: 16, name: 'Kanchenjunga Trekking', type: 'Adventure', description: 'Base camp trek to Goecha La', entry_fee: 1000 },
    { attraction_id: 17, name: 'Dubdi Monastery', type: 'Religious', description: 'Oldest monastery in Sikkim (1701)', entry_fee: 40 },
  ],
  8: [
    { attraction_id: 18, name: 'Rhododendron Sanctuary', type: 'Natural', description: 'Protected forest with 24 rhododendron species', entry_fee: 200 },
    { attraction_id: 19, name: 'Hot Springs', type: 'Wellness', description: 'Sulphur hot springs with medicinal properties', entry_fee: 100 },
  ],
}

export const accommodations = {
  1: [
    { accommodation_id: 1, name: 'Elgin Nor-Khill Hotel', type: 'hotel', price_per_night: 8500, rating: 4.8 },
    { accommodation_id: 2, name: 'Hotel Sonam Delek', type: 'hotel', price_per_night: 3200, rating: 4.2 },
    { accommodation_id: 3, name: 'Gangtok Homestay', type: 'homestay', price_per_night: 1500, rating: 4.5 },
  ],
  2: [
    { accommodation_id: 4, name: 'Pelling Heights Resort', type: 'resort', price_per_night: 6500, rating: 4.7 },
    { accommodation_id: 5, name: 'Kanchenjunga View Homestay', type: 'homestay', price_per_night: 2000, rating: 4.4 },
  ],
  3: [
    { accommodation_id: 6, name: 'Mountain Pass Guesthouse', type: 'hotel', price_per_night: 2500, rating: 4.0 },
  ],
  4: [
    { accommodation_id: 7, name: 'Tsomgo Lake Lodge', type: 'resort', price_per_night: 4500, rating: 4.6 },
    { accommodation_id: 8, name: 'Alpine Retreat', type: 'homestay', price_per_night: 1800, rating: 4.3 },
  ],
  5: [
    { accommodation_id: 9, name: 'Lachung Resort', type: 'resort', price_per_night: 5500, rating: 4.8 },
    { accommodation_id: 10, name: 'Village Homestay', type: 'homestay', price_per_night: 1200, rating: 4.6 },
  ],
  6: [
    { accommodation_id: 11, name: 'Tea Garden Resort', type: 'resort', price_per_night: 4200, rating: 4.5 },
    { accommodation_id: 12, name: 'Ravangla Inn', type: 'hotel', price_per_night: 2800, rating: 4.1 },
  ],
  7: [
    { accommodation_id: 13, name: 'Trekkers Hut', type: 'homestay', price_per_night: 900, rating: 4.3 },
  ],
  8: [
    { accommodation_id: 14, name: 'Yumthang Valley Lodge', type: 'resort', price_per_night: 5500, rating: 4.9 },
    { accommodation_id: 15, name: 'Flower Valley Camp', type: 'homestay', price_per_night: 2200, rating: 4.7 },
  ],
}

export const restaurants = {
  1: [
    { restaurant_id: 1, name: 'Nimtho', cuisine_type: 'Sikkimese', avg_cost: 600, rating: 4.7 },
    { restaurant_id: 2, name: 'Dragon Den', cuisine_type: 'Chinese-Tibetan', avg_cost: 400, rating: 4.4 },
    { restaurant_id: 3, name: 'Taste of Tibet', cuisine_type: 'Tibetan', avg_cost: 350, rating: 4.5 },
  ],
  2: [
    { restaurant_id: 4, name: 'Pelling Diner', cuisine_type: 'Multi-Cuisine', avg_cost: 450, rating: 4.3 },
    { restaurant_id: 5, name: 'Mountain Momos', cuisine_type: 'Nepali', avg_cost: 250, rating: 4.6 },
  ],
  3: [
    { restaurant_id: 6, name: 'Pass Canteen', cuisine_type: 'Indian', avg_cost: 300, rating: 3.9 },
  ],
  4: [
    { restaurant_id: 7, name: 'Lake View Café', cuisine_type: 'Café', avg_cost: 400, rating: 4.4 },
  ],
  5: [
    { restaurant_id: 8, name: 'Himalayan Kitchen', cuisine_type: 'Sikkimese', avg_cost: 500, rating: 4.7 },
    { restaurant_id: 9, name: 'Valley Dhaba', cuisine_type: 'Indian', avg_cost: 200, rating: 4.2 },
  ],
  6: [
    { restaurant_id: 10, name: 'Tea Estate Café', cuisine_type: 'Café', avg_cost: 350, rating: 4.5 },
  ],
  7: [
    { restaurant_id: 11, name: 'Trekkers Café', cuisine_type: 'Multi-Cuisine', avg_cost: 300, rating: 4.2 },
  ],
  8: [
    { restaurant_id: 12, name: 'Valley Blooms Restaurant', cuisine_type: 'Nepali', avg_cost: 400, rating: 4.6 },
  ],
}

export const healthcare = {
  1: [
    { healthcare_id: 1, name: 'STNM Hospital', type: 'hospital', contact_number: '03592-202334', emergency_available: true },
    { healthcare_id: 2, name: 'Gangtok Polyclinic', type: 'clinic', contact_number: '03592-123456', emergency_available: false },
  ],
  2: [
    { healthcare_id: 3, name: 'Pelling Health Centre', type: 'hospital', contact_number: '03595-250345', emergency_available: true },
  ],
  3: [
    { healthcare_id: 4, name: 'Nathula Emergency Clinic', type: 'clinic', contact_number: '03592-234567', emergency_available: true },
  ],
  4: [
    { healthcare_id: 5, name: 'Tsomgo Medical Post', type: 'clinic', contact_number: '03596-345678', emergency_available: true },
  ],
  5: [
    { healthcare_id: 6, name: 'Lachung Community Hospital', type: 'hospital', contact_number: '03594-456789', emergency_available: true },
  ],
  6: [
    { healthcare_id: 7, name: 'Ravangla CHC', type: 'hospital', contact_number: '03591-567890', emergency_available: false },
  ],
  7: [
    { healthcare_id: 8, name: 'Yuksom Dispensary', type: 'clinic', contact_number: '03595-678901', emergency_available: false },
  ],
  8: [
    { healthcare_id: 9, name: 'Yumthang Aid Post', type: 'clinic', contact_number: '03594-789012', emergency_available: true },
  ],
}

export const wildlife = {
  1: [],
  2: [
    { wildlife_id: 1, name: 'Red Panda', sanctuary_name: 'Kanchenjunga Biosphere', best_time: 'October – November' },
    { wildlife_id: 2, name: 'Snow Leopard', sanctuary_name: 'Kanchenjunga Biosphere', best_time: 'January – March' },
  ],
  5: [
    { wildlife_id: 3, name: 'Himalayan Monal', sanctuary_name: 'Shingba Rhododendron Sanctuary', best_time: 'April – June' },
    { wildlife_id: 4, name: 'Barking Deer', sanctuary_name: 'Kyongnosla Alpine Sanctuary', best_time: 'Year-round' },
  ],
  7: [
    { wildlife_id: 5, name: 'Black Bear', sanctuary_name: 'Kanchenjunga National Park', best_time: 'March – May' },
    { wildlife_id: 6, name: 'Blue Sheep', sanctuary_name: 'Kanchenjunga National Park', best_time: 'October – December' },
  ],
  8: [
    { wildlife_id: 7, name: 'Yak', sanctuary_name: 'Yumthang Valley', best_time: 'Year-round' },
    { wildlife_id: 8, name: 'Himalayan Tahr', sanctuary_name: 'Yumthang Valley', best_time: 'April – June' },
  ],
}

export const festivals = [
  { festival_id: 1, destination_id: 1, name: 'Losar Festival', season: 'Winter', start_date: 'Feb 10', end_date: 'Feb 13', description: 'Tibetan New Year celebrated with masked dances and traditional rituals' },
  { festival_id: 2, destination_id: 1, name: 'Saga Dawa', season: 'Summer', start_date: 'Jun 3', end_date: 'Jun 3', description: 'Most sacred Buddhist festival celebrating birth and enlightenment of Buddha' },
  { festival_id: 3, destination_id: 2, name: 'Pang Lhabsol', season: 'Autumn', start_date: 'Sep 15', end_date: 'Sep 17', description: 'Festival worshipping Kanchenjunga as guardian deity' },
  { festival_id: 4, destination_id: 4, name: 'Tendong Lho Rum Faat', season: 'Autumn', start_date: 'Aug 8', end_date: 'Aug 8', description: 'Lepcha festival worshipping Mount Tendong' },
  { festival_id: 5, destination_id: 6, name: 'Maghey Sankranti', season: 'Winter', start_date: 'Jan 14', end_date: 'Jan 15', description: 'Harvest festival marking the end of winter solstice' },
  { festival_id: 6, destination_id: 7, name: 'Rabdentse Festival', season: 'Spring', start_date: 'Mar 20', end_date: 'Mar 22', description: 'Cultural festival at the ruins of Sikkim\'s second capital' },
]

export const sightseeing = {
  1: [
    { site_id: 1, name: 'Banjhakri Falls', description: 'Energy Park surrounding a beautiful waterfall', timings: '9 AM – 6 PM', entry_fee: 50 },
    { site_id: 2, name: 'Do-Drul Chorten', description: 'One of the most important stupas in Sikkim', timings: '6 AM – 8 PM', entry_fee: 0 },
    { site_id: 3, name: 'Flower Exhibition Centre', description: 'Seasonal display of Sikkim\'s diverse orchids and flowers', timings: '9 AM – 5 PM', entry_fee: 30 },
  ],
  2: [
    { site_id: 4, name: 'Khecheopalri Lake', description: 'Sacred wish-fulfilling lake surrounded by forest', timings: '6 AM – 6 PM', entry_fee: 0 },
    { site_id: 5, name: 'Singshore Bridge', description: 'Highest suspension bridge in South Asia at 198m', timings: 'Sunrise – Sunset', entry_fee: 25 },
  ],
  4: [
    { site_id: 6, name: 'Tsomgo Lake Sunrise Point', description: 'Best vantage for sunrise over the frozen lake', timings: '5 AM – 8 AM', entry_fee: 0 },
  ],
  5: [
    { site_id: 7, name: 'Shingba Rhododendron Sanctuary', description: 'Protected sanctuary with 24 rhododendron species', timings: '8 AM – 5 PM', entry_fee: 150 },
  ],
  6: [
    { site_id: 8, name: 'Buddha Park Ravangla', description: '130-ft Maitreya Buddha statue amid beautiful gardens', timings: '8 AM – 6 PM', entry_fee: 100 },
    { site_id: 9, name: 'Ralang Monastery', description: 'Beautiful 16th-century monastery with murals', timings: '7 AM – 7 PM', entry_fee: 0 },
  ],
}

export const tourPackages = [
  {
    package_id: 1,
    destination_id: 1,
    name: 'Gangtok Cultural Escape',
    duration_days: 3,
    price: 8999,
    description: 'Explore monasteries, markets, and mountain views in Sikkim\'s vibrant capital',
    includes: ['Hotel', 'Breakfast', 'City Tour', 'Guide'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
  },
  {
    package_id: 2,
    destination_id: 2,
    name: 'Kanchenjunga Panorama',
    duration_days: 5,
    price: 22999,
    description: 'Breathtaking views of Asia\'s third-highest peak from Pelling\'s premium viewpoints',
    includes: ['Resort', 'All Meals', 'Monastery Tour', 'Skywalk'],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400',
  },
  {
    package_id: 3,
    destination_id: 3,
    name: 'Himalayan High Altitude Adventure',
    duration_days: 5,
    price: 19999,
    description: 'Journey through the ancient Silk Road to Nathula Pass and beyond',
    includes: ['Hotel', 'Breakfast', 'Permit', 'Transport'],
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400',
  },
  {
    package_id: 4,
    destination_id: 4,
    name: 'Sacred Lake Discovery',
    duration_days: 4,
    price: 14999,
    description: 'Visit the holy Tsomgo Lake with yak rides and traditional rituals',
    includes: ['Lodge', 'Breakfast', 'Yak Safari', 'Guide'],
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400',
  },
  {
    package_id: 5,
    destination_id: 5,
    name: 'North Sikkim Valley Explorer',
    duration_days: 6,
    price: 25999,
    description: 'Deep into North Sikkim: Lachung, Yumthang, and Zero Point in one journey',
    includes: ['Resort', 'All Meals', 'Permits', 'Transport', 'Guide'],
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400',
  },
  {
    package_id: 6,
    destination_id: 6,
    name: 'Tea Garden & Buddha Retreat',
    duration_days: 4,
    price: 12999,
    description: 'Serene retreat in Ravangla among tea gardens and the iconic Buddha statue',
    includes: ['Resort', 'Breakfast', 'Tea Tour', 'Buddha Park'],
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400',
  },
  {
    package_id: 7,
    destination_id: 7,
    name: 'Kanchenjunga Trek Base',
    duration_days: 7,
    price: 28999,
    description: 'Multi-day trek through pristine forests to Kanchenjunga National Park',
    includes: ['Camp', 'All Meals', 'Trek Permit', 'Guide', 'Porter'],
    image: 'https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=400',
  },
  {
    package_id: 8,
    destination_id: 8,
    name: 'Valley of Flowers Escape',
    duration_days: 5,
    price: 24999,
    description: 'Witness the magical bloom of rhododendrons in Yumthang Valley',
    includes: ['Lodge', 'All Meals', 'Sanctuary Entry', 'Guide'],
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400',
  },
]

export const reviews = [
  { review_id: 1, user_id: 2, destination_id: 1, rating: 5, comment: 'Gangtok is an absolutely magical city. The monasteries, the MG Road, and the views of Kanchenjunga made this an unforgettable trip!', review_date: '2025-01-25', user_name: 'Priya Singh' },
  { review_id: 2, user_id: 3, destination_id: 1, rating: 4, comment: 'Great city with a lot to explore. The local cuisine is fantastic – try the Thukpa and Momos!', review_date: '2025-02-01', user_name: 'Amit Patel' },
  { review_id: 3, user_id: 4, destination_id: 2, rating: 5, comment: 'Pelling exceeded all my expectations. Woke up to Kanchenjunga right outside my window – absolutely breathtaking!', review_date: '2025-01-15', user_name: 'Neha Sharma' },
  { review_id: 4, user_id: 5, destination_id: 4, rating: 5, comment: 'Tsomgo Lake is sacred and serene. The yak ride around the lake was a highlight. Best visited in spring for the reflections.', review_date: '2025-02-10', user_name: 'Vikram Gupta' },
  { review_id: 5, user_id: 6, destination_id: 3, rating: 4, comment: 'The views from Nathula Pass are unlike anything else. Very cold but worth it for the history and scenery.', review_date: '2025-01-20', user_name: 'Anjali Verma' },
  { review_id: 6, user_id: 7, destination_id: 5, rating: 5, comment: 'Lachung in April – full bloom of rhododendrons everywhere! Zero Point was surreal, like walking in clouds.', review_date: '2025-01-28', user_name: 'Rohan Desai' },
  { review_id: 7, user_id: 8, destination_id: 6, rating: 4, comment: 'Ravangla is perfect for those seeking peace. The Buddha statue is magnificent, and the tea gardens are so green!', review_date: '2025-02-05', user_name: 'Divya Nair' },
  { review_id: 8, user_id: 9, destination_id: 7, rating: 5, comment: 'If you love trekking, Yuksom is your paradise. The trek to Goecha La is challenging but incredibly rewarding.', review_date: '2025-02-12', user_name: 'Arjun Iyer' },
  { review_id: 9, user_id: 10, destination_id: 8, rating: 5, comment: 'Yumthang in full bloom is like walking through a painting. A must-visit destination for every nature lover!', review_date: '2025-01-30', user_name: 'Sneha Banerjee' },
  { review_id: 10, user_id: 2, destination_id: 4, rating: 4, comment: 'Beautiful glacial lake but very crowded on weekends. Early morning visit is highly recommended.', review_date: '2025-02-08', user_name: 'Priya Singh' },
]

export const users = [
  { user_id: 1, name: 'Admin User', email: 'admin@example.com', password: 'admin123', role: 'admin' },
  { user_id: 2, name: 'Priya Singh', email: 'priya@example.com', password: 'pass123', role: 'user' },
  { user_id: 3, name: 'Amit Patel', email: 'amit@example.com', password: 'pass123', role: 'user' },
]

export const bookings = [
  { booking_id: 1, user_id: 2, package_id: 1, booking_date: '2025-01-15', number_of_people: 2, total_price: 17998, status: 'confirmed', package_name: 'Gangtok Cultural Escape', destination: 'Gangtok' },
  { booking_id: 2, user_id: 2, package_id: 4, booking_date: '2025-02-01', number_of_people: 3, total_price: 44997, status: 'pending', package_name: 'Sacred Lake Discovery', destination: 'Tsomgo Lake' },
  { booking_id: 3, user_id: 3, package_id: 2, booking_date: '2025-01-20', number_of_people: 4, total_price: 91996, status: 'completed', package_name: 'Kanchenjunga Panorama', destination: 'Pelling' },
]
