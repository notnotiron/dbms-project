# SikkimTrails – Tourism Management System

## Project Overview
A full-stack Tourism Management System for Sikkim with a production-ready React frontend and PostgreSQL database. Features destination discovery, tour package booking, reviews, user dashboard, and admin panel.

## Tech Stack

### Frontend
- **React** (functional components + hooks)
- **Vite** (dev server on port 5000)
- **Tailwind CSS v3** (utility-first styling)
- **React Router v7** (client-side routing)
- **Framer Motion** (animations)
- **Lucide React** (icon library)
- **Axios** (API service layer — ready for real backend)

### Backend / Database
- **PostgreSQL** (Replit's built-in DB via `pg` package)
- Database setup script: `setup-database.js`

## Folder Structure

```
src/
├── components/
│   ├── common/         # Navbar, Footer, Modal, LoadingSpinner
│   ├── cards/          # DestinationCard, PackageCard, ReviewCard
│   ├── forms/          # (extensible slot)
│   └── admin/          # (extensible slot)
├── pages/
│   ├── LandingPage.jsx       # Hero, featured destinations, packages
│   ├── LoginPage.jsx         # Login with demo buttons
│   ├── SignupPage.jsx        # Registration with validation
│   ├── DashboardPage.jsx     # User bookings, reviews, recommendations
│   ├── DestinationPage.jsx   # 10-tab detail view
│   ├── TripPlansPage.jsx     # Searchable destination/package listing
│   ├── BookingPage.jsx       # 3-step booking flow
│   ├── ReviewPage.jsx        # Write + view reviews
│   └── AdminPanel.jsx        # Admin CRUD interface
├── contexts/
│   └── AuthContext.jsx       # JWT-style auth (localStorage)
├── services/
│   └── api.js               # Service layer (mock data, swap for real API)
├── data/
│   └── mockData.js          # 8 destinations, 15 attractions, packages etc.
└── index.css                # Tailwind + custom component classes
```

## Pages & Routes

| Route | Page | Auth |
|-------|------|------|
| `/` | Landing Page | Public |
| `/login` | Login | Public |
| `/signup` | Signup | Public |
| `/destinations` | Destination Listing | Public |
| `/destinations/:id` | Destination Detail | Public |
| `/packages` | Tour Packages | Public |
| `/dashboard` | User Dashboard | User required |
| `/booking/:packageId` | Booking Flow | User required |
| `/reviews/:destinationId` | Write/View Reviews | User required |
| `/admin` | Admin Panel | Admin role required |

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| User | priya@example.com | pass123 |

## Database Schema (PostgreSQL)

8 tables: `users`, `destination`, `attraction`, `accommodation`, `healthcare`, `tour_package`, `booking`, `review`

Run `node setup-database.js` to initialize the schema and seed data.

## Features

### Landing Page
- Auto-rotating hero background images (5s interval)
- Season and location search
- Featured destination cards
- Why Us section
- Featured packages section
- CTA section

### Destination Page
- Full-screen hero with overlay
- Sticky tab navigation (10 tabs):
  Overview / Attractions / Sightseeing / Restaurants / Wildlife / Accommodation / Healthcare / Festivals / Packages / Reviews
- Only shows tabs with data

### Booking Flow (3 Steps)
1. Package overview + inclusions
2. Traveller count, date picker, contact
3. Summary + confirmation

### Admin Panel
- Left sidebar navigation (desktop)
- Horizontal tab strip (mobile)
- Overview dashboard with stats
- CRUD tables for: Destinations, Packages, Bookings, Users, Reviews
- Add/Edit modals with forms
- Delete confirmation modal

## Development

```bash
npm run dev      # Start Vite dev server on port 5000
npm run build    # Build for production
```

## Workflows

- **Start application** – `npm run dev` (webview, port 5000) — main frontend
- **Setup Tourism Database** – `node setup-database.js` (one-time DB init)

## Connecting to a Real Backend

The `src/services/api.js` file uses mock data with simulated delays. To connect a real backend:
1. Replace service functions with `axios` calls to your API
2. Update `AuthContext` to use JWT tokens instead of localStorage user objects
3. Set `VITE_API_URL` environment variable

## Notes
- Tailwind CSS v3 (downgraded from v4 for config-file compatibility)
- Mobile responsive throughout
- All animations use Framer Motion
- Protected routes redirect to `/login` when unauthenticated
- Admin route redirects non-admin users to homepage
