# SikkimTrails – Tourism Management System

## Project Overview
A full-stack Tourism Management System for Sikkim with a production-ready React frontend, Express backend, and normalized PostgreSQL database. Features destination discovery, tour package booking, reviews, user dashboard, and admin panel — all fully dynamic with real database data.

## Tech Stack

### Frontend
- **React** (functional components + hooks)
- **Vite** (dev server on port 5000)
- **Tailwind CSS v3** (utility-first styling — must stay on v3, v4 incompatible)
- **React Router v7** (client-side routing)
- **Framer Motion** (animations)
- **Lucide React** (icon library)

### Backend
- **Express.js** (API server on port 3001)
- **PostgreSQL** (Replit's built-in DB, accessed via `pg` + `DATABASE_URL`)
- Vite proxies `/api/*` → `localhost:3001`

## Folder Structure

```
src/
├── config/
│   └── images.js           # Developer-updatable image config (maps by ID)
├── services/
│   └── api.js              # API service layer (destinationService, packageService, etc.)
├── contexts/
│   └── AuthContext.jsx     # Auth state (user object, login/logout)
├── components/
│   ├── common/             # Navbar, Footer, Modal, LoadingSpinner, PageLoader
│   └── cards/              # DestinationCard, PackageCard, ReviewCard
└── pages/
    ├── LandingPage.jsx     # Hero with rotating images, real destination/package data
    ├── TripPlansPage.jsx   # Shared for /destinations and /packages with filters
    ├── DestinationPage.jsx # Detail with tabs: Overview, Attractions, Stay, Healthcare, Packages, Reviews
    ├── BookingPage.jsx     # 3-step booking flow → writes to DB
    ├── DashboardPage.jsx   # User bookings + reviews from DB
    ├── ReviewPage.jsx      # Write + view reviews for a destination
    ├── LoginPage.jsx       # Real DB auth
    ├── SignupPage.jsx       # Creates real DB user
    └── AdminPanel.jsx      # Admin view
server.js                    # Express API (all routes)
```

## Database Schema (8 tables)

| Table | Key Columns |
|---|---|
| `users` | user_id, name, email, password, role |
| `destination` | destination_id, name, district, description, best_season |
| `attraction` | attraction_id, destination_id, name, type, entry_fee |
| `accommodation` | accommodation_id, destination_id, name, type, price_per_night, rating |
| `healthcare` | healthcare_id, destination_id, name, type, contact_number |
| `tour_package` | package_id, destination_id, name, duration_days, price, description |
| `booking` | booking_id, user_id, package_id, booking_date, number_of_people, total_price, status |
| `review` | review_id, user_id, destination_id, rating, comment, review_date |

## API Routes

| Method | Path | Description |
|---|---|---|
| POST | `/api/login` | Authenticate user |
| POST | `/api/signup` | Create new user |
| GET | `/api/destinations` | List all destinations (search/district/season filters) |
| GET | `/api/destinations/:id` | Full destination detail with attractions, accommodations, healthcare, packages, reviews |
| GET | `/api/packages` | List all packages with destination info (price/days/search filters) |
| GET | `/api/packages/:id` | Single package with destination |
| POST | `/api/bookings` | Create booking (writes to DB) |
| GET | `/api/bookings/user/:userId` | User's bookings with package/destination names |
| PUT | `/api/bookings/:id/cancel` | Cancel a booking |
| GET | `/api/reviews/destination/:id` | Reviews for a destination with user names |
| GET | `/api/reviews/user/:userId` | User's reviews with destination names |
| POST | `/api/reviews` | Submit a new review |

## Image Configuration

`src/config/images.js` — developer-updatable image maps:
- `DESTINATION_IMAGES[destination_id]` — map destination IDs to image URLs
- `PACKAGE_IMAGES[package_id]` — null falls back to destination image
- `HERO_IMAGES` — array of landing page hero images
- `getDestinationImage(id)` and `getPackageImage(id, destId)` helpers

Replace any Unsplash URL with a local path (e.g., `/images/gangtok.jpg`) or CDN URL.

## Running Locally

1. Start Backend: `node server.js` (port 3001)
2. Start Frontend: `npm run dev` (port 5000)

Both workflows must run simultaneously.

## Demo Accounts

- Admin: `admin@sikkimtrails.com` / `admin123`
- User: `demo@sikkimtrails.com` / `demo123`

These users must exist in the `users` table in the database.

## Seed Data Summary

- 8 destinations (Gangtok, Namchi, Ravangla, Pelling, Yuksom, North Sikkim, Zuluk, Singtam)
- 15 attractions
- 10 accommodations
- 7 tour packages
- 6 healthcare facilities
- 8+ users
