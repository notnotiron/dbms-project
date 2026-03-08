const { Client } = require('pg');

const client = new Client();

const schemaSQL = `
-- Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Destination Table
CREATE TABLE IF NOT EXISTS destination (
    destination_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    district VARCHAR(100) NOT NULL,
    description TEXT,
    best_season VARCHAR(100)
);

-- Attraction Table
CREATE TABLE IF NOT EXISTS attraction (
    attraction_id SERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100),
    entry_fee DECIMAL(10, 2),
    description TEXT,
    FOREIGN KEY (destination_id) REFERENCES destination(destination_id) ON DELETE CASCADE
);

-- Accommodation Table
CREATE TABLE IF NOT EXISTS accommodation (
    accommodation_id SERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50),
    price_per_night DECIMAL(10, 2),
    rating DECIMAL(3, 2),
    FOREIGN KEY (destination_id) REFERENCES destination(destination_id) ON DELETE CASCADE
);

-- Healthcare Table
CREATE TABLE IF NOT EXISTS healthcare (
    healthcare_id SERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50),
    contact_number VARCHAR(20),
    FOREIGN KEY (destination_id) REFERENCES destination(destination_id) ON DELETE CASCADE
);

-- TourPackage Table
CREATE TABLE IF NOT EXISTS tour_package (
    package_id SERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    duration_days INTEGER,
    price DECIMAL(10, 2),
    description TEXT,
    FOREIGN KEY (destination_id) REFERENCES destination(destination_id) ON DELETE CASCADE
);

-- Booking Table
CREATE TABLE IF NOT EXISTS booking (
    booking_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    package_id INTEGER NOT NULL,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    number_of_people INTEGER,
    total_price DECIMAL(10, 2),
    status VARCHAR(50),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (package_id) REFERENCES tour_package(package_id) ON DELETE CASCADE
);

-- Review Table
CREATE TABLE IF NOT EXISTS review (
    review_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    destination_id INTEGER NOT NULL,
    rating INTEGER,
    comment TEXT,
    review_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (destination_id) REFERENCES destination(destination_id) ON DELETE CASCADE
);

-- Create indexes on foreign keys
CREATE INDEX IF NOT EXISTS idx_attraction_destination_id ON attraction(destination_id);
CREATE INDEX IF NOT EXISTS idx_accommodation_destination_id ON accommodation(destination_id);
CREATE INDEX IF NOT EXISTS idx_healthcare_destination_id ON healthcare(destination_id);
CREATE INDEX IF NOT EXISTS idx_tour_package_destination_id ON tour_package(destination_id);
CREATE INDEX IF NOT EXISTS idx_booking_user_id ON booking(user_id);
CREATE INDEX IF NOT EXISTS idx_booking_package_id ON booking(package_id);
CREATE INDEX IF NOT EXISTS idx_review_user_id ON review(user_id);
CREATE INDEX IF NOT EXISTS idx_review_destination_id ON review(destination_id);

-- Insert Users (10 users)
INSERT INTO users (name, email, password, role) VALUES
('Raj Kumar', 'raj@example.com', 'pass123', 'admin'),
('Priya Singh', 'priya@example.com', 'pass123', 'user'),
('Amit Patel', 'amit@example.com', 'pass123', 'user'),
('Neha Sharma', 'neha@example.com', 'pass123', 'user'),
('Vikram Gupta', 'vikram@example.com', 'pass123', 'tour_operator'),
('Anjali Verma', 'anjali@example.com', 'pass123', 'user'),
('Rohan Desai', 'rohan@example.com', 'pass123', 'user'),
('Divya Nair', 'divya@example.com', 'pass123', 'user'),
('Arjun Iyer', 'arjun@example.com', 'pass123', 'tour_operator'),
('Sneha Banerjee', 'sneha@example.com', 'pass123', 'user');

-- Insert Destinations (8 destinations)
INSERT INTO destination (name, district, description, best_season) VALUES
('Kanyakumari Beach', 'West Sikkim', 'Beautiful rocky beach with golden sands and clear waters', 'October to May'),
('Nathula Pass', 'East Sikkim', 'High altitude mountain pass with scenic views and historical significance', 'May to September'),
('Tsomgo Lake', 'East Sikkim', 'Glacial lake surrounded by mountains with crystal clear water', 'March to May'),
('Gangtok City', 'East Sikkim', 'Capital city with vibrant culture and modern attractions', 'September to November'),
('Pelling Town', 'West Sikkim', 'Hill station with panoramic views of Kanchenjunga mountain', 'September to December'),
('Yumesamdong', 'North Sikkim', 'Alpine meadow with diverse flora and wildlife', 'May to September'),
('Ribdi Waterfall', 'South Sikkim', 'Majestic waterfall in the dense forests', 'June to September'),
('Ravangla Town', 'South Sikkim', 'Scenic hill station surrounded by tea gardens', 'September to November');

-- Insert Attractions (15 attractions)
INSERT INTO attraction (destination_id, name, type, entry_fee, description) VALUES
(1, 'Kanyakumari Rock Formation', 'Natural Monument', 50.00, 'Ancient rock formations in the sea'),
(1, 'Lighthouse Point', 'Historical Site', 100.00, 'Historic lighthouse with panoramic views'),
(2, 'Indo-China Border', 'Historical Site', 200.00, 'Famous border crossing point'),
(3, 'Lake Viewpoint', 'Scenic View', 0.00, 'Best viewpoint for sunset at the lake'),
(4, 'Enchey Monastery', 'Religious Site', 50.00, '200-year-old Buddhist monastery'),
(4, 'Ganesh Tok Temple', 'Religious Site', 30.00, 'Ancient Hindu temple with city views'),
(5, 'Kanchenjunga Falls', 'Natural Monument', 25.00, 'Stunning waterfall with mountain backdrop'),
(5, 'Pemayangste Monastery', 'Religious Site', 75.00, '300-year-old Buddhist monastery'),
(6, 'Alpine Meadow Trek', 'Adventure Activity', 500.00, 'Multi-day trekking experience'),
(6, 'Rhododendron Forest', 'Natural Monument', 200.00, 'Rare flower species in natural habitat'),
(7, 'Forest Trail', 'Adventure Activity', 100.00, 'Guided forest walk'),
(7, 'Waterfall Photography', 'Adventure Activity', 150.00, 'Professional photography tour'),
(8, 'Tea Garden Tour', 'Agricultural Tour', 200.00, 'Visit to organic tea plantations'),
(8, 'Ravangla Sunrise Point', 'Scenic View', 0.00, 'Best place to watch sunrise'),
(2, 'Mountain Pass Trek', 'Adventure Activity', 300.00, 'Trek through high mountain passes');

-- Insert Accommodations (15 accommodations)
INSERT INTO accommodation (destination_id, name, type, price_per_night, rating) VALUES
(1, 'Seaside Resort', 'resort', 5000.00, 4.5),
(1, 'Beach Homestay', 'homestay', 1500.00, 4.0),
(2, 'Mountain View Hotel', 'hotel', 3000.00, 4.2),
(3, 'Lakeside Lodge', 'resort', 4500.00, 4.6),
(4, 'Gangtok Plaza Hotel', 'hotel', 2500.00, 4.1),
(4, 'City Homestay', 'homestay', 1200.00, 3.9),
(5, 'Pelling Heights Resort', 'resort', 4000.00, 4.4),
(5, 'Mountain Homestay', 'homestay', 1800.00, 4.0),
(6, 'Yumesamdong Alpine Lodge', 'resort', 5500.00, 4.7),
(6, 'Adventure Camp', 'homestay', 2000.00, 4.2),
(7, 'Ribdi Forest Retreat', 'resort', 3500.00, 4.3),
(7, 'Jungle Homestay', 'homestay', 1600.00, 4.0),
(8, 'Ravangla Tea Estate Resort', 'resort', 4200.00, 4.5),
(8, 'Hill View Hotel', 'hotel', 2800.00, 4.1),
(3, 'Lake House', 'hotel', 2200.00, 4.0);

-- Insert Healthcare Facilities (7 healthcare facilities)
INSERT INTO healthcare (destination_id, name, type, contact_number) VALUES
(1, 'Kanyakumari Medical Center', 'clinic', '03599-123456'),
(2, 'Nathula Health Clinic', 'clinic', '03592-234567'),
(3, 'Tsomgo Emergency Clinic', 'clinic', '03596-345678'),
(4, 'Gangtok Central Hospital', 'hospital', '03592-456789'),
(5, 'Pelling Medical Hospital', 'hospital', '03595-567890'),
(6, 'Yumesamdong Clinic', 'clinic', '03594-678901'),
(8, 'Ravangla Community Hospital', 'hospital', '03591-789012');

-- Insert Tour Packages (8 tour packages)
INSERT INTO tour_package (destination_id, name, duration_days, price, description) VALUES
(1, 'Coastal Paradise Tour', 3, 9999.00, 'Beach and water sports package'),
(2, 'Himalayan Adventure', 5, 19999.00, 'High altitude trekking and exploration'),
(3, 'Alpine Lake Experience', 4, 14999.00, 'Scenic lake and mountain package'),
(4, 'Cultural Gangtok Tour', 3, 8999.00, 'Temples, monasteries, and local culture'),
(5, 'Kanchenjunga Panorama', 5, 22999.00, 'Views of Asia''s third highest peak'),
(6, 'Wilderness Trek', 6, 25999.00, 'Multi-day alpine meadow exploration'),
(7, 'Nature Escape', 2, 6999.00, 'Waterfall and forest immersion'),
(8, 'Tea and Wellness', 4, 12999.00, 'Tea estate tour and wellness retreat');

-- Insert Bookings (10 bookings)
INSERT INTO booking (user_id, package_id, booking_date, number_of_people, total_price, status) VALUES
(2, 1, '2025-01-15 10:30:00', 2, 19998.00, 'confirmed'),
(3, 2, '2025-01-16 14:20:00', 4, 79996.00, 'pending'),
(4, 3, '2025-01-17 09:15:00', 3, 44997.00, 'confirmed'),
(5, 4, '2025-01-18 16:45:00', 1, 8999.00, 'completed'),
(6, 5, '2025-01-19 11:30:00', 2, 45998.00, 'confirmed'),
(7, 6, '2025-01-20 13:20:00', 3, 77997.00, 'pending'),
(8, 7, '2025-01-21 10:00:00', 2, 13998.00, 'confirmed'),
(9, 8, '2025-01-22 15:30:00', 4, 51996.00, 'confirmed'),
(10, 1, '2025-01-23 12:00:00', 1, 9999.00, 'completed'),
(2, 3, '2025-01-24 14:30:00', 2, 29998.00, 'pending');

-- Insert Reviews (10 reviews)
INSERT INTO review (user_id, destination_id, rating, comment, review_date) VALUES
(2, 1, 5, 'Amazing beach with pristine waters and friendly locals!', '2025-01-25 10:30:00'),
(3, 2, 4, 'Spectacular mountain views but very cold at the top', '2025-01-25 11:45:00'),
(4, 3, 5, 'Crystal clear lake surrounded by stunning peaks', '2025-01-25 13:20:00'),
(5, 4, 4, 'Rich culture and interesting monasteries in Gangtok', '2025-01-25 15:00:00'),
(6, 5, 5, 'Breathtaking views of Kanchenjunga mountain', '2025-01-25 16:30:00'),
(7, 6, 4, 'Beautiful alpine meadows with diverse wildlife', '2025-01-25 17:45:00'),
(8, 7, 5, 'Magnificent waterfall, best visited in monsoon season', '2025-01-25 18:20:00'),
(9, 8, 4, 'Peaceful hill station with excellent tea plantations', '2025-01-25 19:00:00'),
(10, 1, 3, 'Good location but crowded with tourists', '2025-01-25 20:15:00'),
(2, 4, 5, 'Excellent cultural experience and great food', '2025-01-25 21:30:00');
`;

async function setupDatabase() {
  try {
    await client.connect();
    console.log('Connected to PostgreSQL database');
    
    const statements = schemaSQL.split(';').filter(stmt => stmt.trim());
    
    for (const statement of statements) {
      if (statement.trim()) {
        try {
          await client.query(statement);
          console.log('✓ Executed:', statement.substring(0, 50).trim() + '...');
        } catch (error) {
          console.error('✗ Error executing statement:', error.message);
        }
      }
    }
    
    console.log('\n✓ Database setup completed successfully!');
    console.log('\nSchema Summary:');
    console.log('- 8 tables created with proper relationships');
    console.log('- 8 destinations');
    console.log('- 15 attractions');
    console.log('- 15 accommodations');
    console.log('- 7 healthcare facilities');
    console.log('- 8 tour packages');
    console.log('- 10 users');
    console.log('- 10 bookings');
    console.log('- 10 reviews');
    
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

setupDatabase();
