# Tourism Management System - Sikkim Database

## Project Overview
A normalized relational PostgreSQL database schema for a Tourism Management System focused on Sikkim destinations. Designed for a DBMS project with proper relationships, constraints, and sample data.

## Database Schema

### Tables (8 total)

1. **users** - User account management
   - user_id (Primary Key, auto-increment)
   - name, email (unique), password, role, created_at

2. **destination** - Tourism destinations in Sikkim
   - destination_id (Primary Key, auto-increment)
   - name, district, description, best_season

3. **attraction** - Attractions at each destination
   - attraction_id (Primary Key, auto-increment)
   - destination_id (Foreign Key → destination)
   - name, type, entry_fee, description

4. **accommodation** - Hotels, resorts, homestays
   - accommodation_id (Primary Key, auto-increment)
   - destination_id (Foreign Key → destination)
   - name, type, price_per_night, rating

5. **healthcare** - Medical facilities at destinations
   - healthcare_id (Primary Key, auto-increment)
   - destination_id (Foreign Key → destination)
   - name, type, contact_number

6. **tour_package** - Pre-designed tour packages
   - package_id (Primary Key, auto-increment)
   - destination_id (Foreign Key → destination)
   - name, duration_days, price, description

7. **booking** - User bookings for tour packages
   - booking_id (Primary Key, auto-increment)
   - user_id (Foreign Key → users)
   - package_id (Foreign Key → tour_package)
   - booking_date, number_of_people, total_price, status

8. **review** - User reviews for destinations
   - review_id (Primary Key, auto-increment)
   - user_id (Foreign Key → users)
   - destination_id (Foreign Key → destination)
   - rating, comment, review_date

## Database Features

- **Primary Keys**: All tables have auto-incrementing primary keys
- **Foreign Keys**: Proper relationships with ON DELETE CASCADE constraints
- **Indexes**: 8 indexes on all foreign key columns for optimized query performance
- **Data Integrity**: Referential integrity enforced through constraints
- **Timestamps**: Automatic timestamp recording for created_at, booking_date, review_date

## Sample Data

The database is pre-populated with realistic data:
- **8 Destinations**: Kanyakumari Beach, Nathula Pass, Tsomgo Lake, Gangtok, Pelling, Yumesamdong, Ribdi Waterfall, Ravangla
- **15 Attractions**: Various cultural, natural, and adventure sites
- **15 Accommodations**: Hotels, resorts, and homestays across destinations
- **7 Healthcare Facilities**: Hospitals and clinics in major destinations
- **8 Tour Packages**: Pre-designed multi-day tourism packages
- **10 Users**: Test user accounts with different roles
- **10 Bookings**: Sample booking transactions with various statuses
- **10 Reviews**: User reviews and ratings for destinations

## Setup

### Running the Setup Script
The database is set up via the "Setup Tourism Database" workflow:

```bash
node setup-database.js
```

This script:
1. Connects to the PostgreSQL database
2. Creates all 8 tables with proper relationships
3. Creates 8 indexes on foreign keys
4. Inserts all sample data
5. Displays a success summary

### Requirements
- Node.js
- PostgreSQL database (provided by Replit)
- pg package (installed via npm)

## Database Connection

The database is accessible via the `DATABASE_URL` environment variable which includes:
- PGHOST: Database host
- PGPORT: 5432
- PGUSER: Database username
- PGPASSWORD: Database password
- PGDATABASE: Database name

## Architecture Notes

- **Normalization**: Database follows 3NF (Third Normal Form) for data integrity
- **Relationships**: All many-to-many and one-to-many relationships properly implemented
- **Cascading Deletes**: Enabled to maintain data consistency
- **Performance**: Indexes on foreign keys ensure efficient joins
- **Scalability**: Schema supports unlimited destinations, attractions, bookings, and reviews

## Files

- `setup-database.js` - Database initialization script with schema and sample data
- `replit.md` - This documentation file

## Status

✓ Database created and initialized
✓ All 8 tables created with proper constraints
✓ All indexes created for optimal query performance
✓ All sample data inserted successfully
✓ Referential integrity enforced
