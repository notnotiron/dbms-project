# SikkimTrails – Full Project Context

## What This Project Is
A full-stack Tourism Management System for Sikkim, India.
- **Frontend**: React + Vite SPA (port 5000) — fully dynamic, no mocked data
- **Backend**: Express.js REST API (port 3001)
- **Database**: PostgreSQL (Replit built-in, accessed via `DATABASE_URL`)
- **Styling**: Tailwind CSS v3 (must stay on v3 — v4 breaks current config)
- **Routing**: React Router v7
- **Animations**: Framer Motion
- **Icons**: Lucide React

## How to Run
1. Start backend: `node server.js` (port 3001)
2. Start frontend: `npm run dev` (port 5000)
Both must run simultaneously. Vite proxies `/api/*` → `localhost:3001`.

## Demo Accounts
- Admin: `admin@sikkimtrails.com` / `admin123`
- User:  `demo@sikkimtrails.com`  / `demo123`

---

## Database Schema (8 tables in PostgreSQL)

```sql
users          (user_id PK, name, email, password[bcrypt], role)
destination    (destination_id PK, name, district, description, best_season)
attraction     (attraction_id PK, destination_id FK, name, type, entry_fee)
accommodation  (accommodation_id PK, destination_id FK, name, type, price_per_night, rating)
healthcare     (healthcare_id PK, destination_id FK, name, type, contact_number)
tour_package   (package_id PK, destination_id FK, name, duration_days, price, description)
booking        (booking_id PK, user_id FK, package_id FK, booking_date DEFAULT NOW(), number_of_people, total_price, status)
review         (review_id PK, user_id FK, destination_id FK, rating, comment, review_date)
```

**Important constraints:**
- `booking` table has NO `travel_date` column
- `destination` table has NO `altitude_m` column
- `tour_package` table has NO `max_people` column
- `booking.status` is either `'confirmed'` or `'cancelled'` (never deleted, only updated)

## Seed Data
- 8 destinations: Gangtok (1), Namchi (2), Ravangla (3), Pelling (4), Yuksom (5), North Sikkim (6), Zuluk (7), Singtam (8)
- 15 attractions, 10 accommodations, 7 tour packages, 6 healthcare facilities, 8+ users

---

## API Routes (all in server.js, port 3001)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/login` | bcrypt compare, returns user object |
| POST | `/api/signup` | bcrypt hash + INSERT users |
| GET | `/api/destinations` | list all (search/district/season filters via ILIKE) |
| GET | `/api/destinations/:id` | full detail: dest + attractions + accomm + healthcare + packages + reviews |
| GET | `/api/packages` | list all with destination info (price/days/search filters) |
| GET | `/api/packages/:id` | single package with destination |
| POST | `/api/bookings` | INSERT booking (user_id, package_id, number_of_people, total_price, status='confirmed') |
| GET | `/api/bookings/user/:userId` | user's bookings with package+destination names |
| PUT | `/api/bookings/:id/cancel` | UPDATE status='cancelled' |
| GET | `/api/reviews/destination/:id` | reviews with user names (JOIN users) |
| GET | `/api/reviews/user/:userId` | user's reviews with destination names |
| POST | `/api/reviews` | INSERT review |

---

## Folder Structure

```
server.js                      ← Express API (all 12 routes)
setup-database.js              ← Creates all 8 tables + seeds data
src/
├── config/
│   └── images.js              ← DEVELOPER-UPDATABLE image map (dest ID → URL)
├── services/
│   └── api.js                 ← All fetch() calls, no component touches fetch directly
├── contexts/
│   └── AuthContext.jsx        ← user state, login(), logout(), localStorage persist
├── components/
│   ├── common/                ← Navbar, Footer, Modal, LoadingSpinner, PageLoader
│   └── cards/                 ← DestinationCard, PackageCard, ReviewCard
└── pages/
    ├── LandingPage.jsx        ← Hero carousel (Framer Motion) + dest/package cards from API
    ├── TripPlansPage.jsx      ← Shared for /destinations AND /packages with filters
    ├── DestinationPage.jsx    ← 6-tab detail (Overview/Attractions/Stay/Healthcare/Packages/Reviews)
    ├── BookingPage.jsx        ← 3-step flow → POST /api/bookings
    ├── DashboardPage.jsx      ← User's bookings + reviews from API
    ├── ReviewPage.jsx         ← Write + view reviews for a destination
    ├── LoginPage.jsx          ← POST /api/login
    ├── SignupPage.jsx         ← POST /api/signup
    └── AdminPanel.jsx         ← Admin view (currently uses some mock data — known issue)
vite.config.js                 ← proxy: /api → localhost:3001
src/index.css                  ← min-width: 360px + overflow-x: hidden (fixes preview pane)
```

---

## Image Configuration (src/config/images.js)

Developer-editable maps. All images are real Sikkim photos from Wikimedia Commons (CC-licensed):

```js
DESTINATION_IMAGES[destination_id]  // keys 1–8
PACKAGE_IMAGES[package_id]          // null = falls back to destination image
HERO_IMAGES                         // array of 3 landing page hero URLs
FALLBACK_IMAGE                      // used when nothing is configured
getDestinationImage(id)             // helper
getPackageImage(id, destId)         // helper with fallback
```

To replace an image: upload the file to the `public/` folder, then edit the URL in `images.js` to `/your-filename.jpg`.

---

## Key Implementation Details

### Backend (server.js)
- Uses `pg.Pool` for connection pooling (not single Client)
- All queries use `$1, $2` parameterized placeholders — never string concat (SQL injection prevention)
- `/api/destinations/:id` runs 5 sequential queries and assembles one JSON object
- `/api/destinations` builds a dynamic WHERE clause with `ILIKE` for case-insensitive partial search
- Passwords: `bcrypt.hash(pw, 10)` on signup, `bcrypt.compare()` on login

### Frontend (React)
- **No component calls fetch() directly** — all go through `src/services/api.js`
- Auth state lives in `AuthContext.jsx`, persisted to `localStorage`
- `TripPlansPage` is a single component that handles BOTH `/destinations` and `/packages` routes
- `DestinationPage` fetches everything in ONE API call, tabs are client-side only
- `BookingPage` 3 steps: view → select people → confirm → POST → redirect to dashboard

### Known Issues / Constraints
- `AdminPanel.jsx` still imports some mock data — not yet fully converted to live API
- Tailwind v4 is **incompatible** with current config — do NOT upgrade
- The preview pane in Replit requires `min-width: 360px` on body (already in index.css)
- No JWT — auth is session-based (user object in React context + localStorage)

---

## How to Add a New Feature (pattern to follow)

1. **DB change**: Edit `setup-database.js` and re-run it
2. **New API route**: Add to `server.js` following existing pattern (pool.query + parameterized)
3. **Frontend**: Add function to `src/services/api.js`, then use it in the page component via `useEffect`

---

## Tech Stack Versions
- Node.js v22
- React 18
- Vite 5
- Tailwind CSS 3 (NOT 4)
- React Router 7
- Express 4
- pg (node-postgres) latest
- bcryptjs latest
- Framer Motion 11
