# Tourism Management System - Sikkim Database

## Project Overview
A normalized relational PostgreSQL database schema for a Tourism Management System focused on Sikkim destinations.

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

## Features

- **Primary Keys**: All tables have auto-incrementing primary keys
- **Foreign Keys**: Proper relationships with ON DELETE CASCADE constraints
- **Indexes**: 8 indexes on all foreign key columns for optimized query performance
- **Data Integrity**: Referential integrity enforced through constraints
- **Timestamps**: Automatic timestamp recording for created_at, booking_date, review_date


### Packages
- Node.js
- PostgreSQL database (provided by Replit)
- pg package (installed via npm)

## Database Connection

The database is accessible via the `DATABASE_URL` environment variable which includes:
- Hostname
- Port
- Database name
- Database password

## Architecture

- **Normalization**: Database follows 3NF (Third Normal Form) for data integrity
- **Relationships**: All many-to-many and one-to-many relationships properly implemented
- **Cascading Deletes**: Enabled to maintain data consistency
- **Performance**: Indexes on foreign keys ensure efficient joins
- **Scalability**: Schema supports unlimited destinations, attractions, bookings, and reviews



