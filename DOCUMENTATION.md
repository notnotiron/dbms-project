# SikkimTrails — System Documentation

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Architecture Overview](#2-architecture-overview)
3. [Frontend Workflow](#3-frontend-workflow)
4. [Database Connection & Backend](#4-database-connection--backend)
5. [API Routes](#5-api-routes)
6. [Authentication Flow](#6-authentication-flow)
7. [Data Flow: Mock vs Real DB](#7-data-flow-mock-vs-real-db)
8. [Page & Route Map](#8-page--route-map)
9. [Running the Project](#9-running-the-project)
10. [Database Schema Summary](#10-database-schema-summary)

---

## 1. Project Overview

**SikkimTrails** is a full-stack Tourism Management System for Sikkim, India. It allows users to browse destinations, view tour packages, make bookings, and leave reviews. Admins have a separate panel for management.

| Layer | Technology |
|---|---|
| Frontend UI | React 19 + Vite 8 |
| Styling | Tailwind CSS v3 |
| Routing | React Router v7 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend API | Express 5 (Node.js) |
| Database | PostgreSQL (Replit managed) |
| DB Client | node-postgres (pg) |

---

## 2. Architecture Overview

```
Browser
   │
   │  HTTP requests
   ▼
Vite Dev Server  (port 5000)
   │
   ├── /  /login  /signup  /destinations  ...
   │       Served as React SPA (client-side routing)
   │
   └── /api/*  ──proxy──►  Express Server (port 3001)
                                   │
                                   │  SQL queries (pg Pool)
                                   ▼
                            PostgreSQL Database
                          (DATABASE_URL env var)
```

There are **two separate processes** running at all times:

| Process | Command | Port | Purpose |
|---|---|---|---|
| Vite (frontend) | `npm run dev` | 5000 | Serves the React app |
| Express (backend) | `node server.js` | 3001 | Handles API calls to PostgreSQL |

Vite proxies any request starting with `/api` to the Express server. This means the React app always uses relative URLs like `/api/signup` — it never needs to know the backend port.

---

## 3. Frontend Workflow

### Entry Point

```
index.html
  └── src/main.jsx
        └── <BrowserRouter>
              └── <AuthProvider>
                    └── <App />
```

`main.jsx` wraps the entire app in:
- `BrowserRouter` — enables client-side URL routing
- `AuthProvider` — provides global authentication state to every component

### App.jsx — Route Definitions

`App.jsx` defines all URL routes and wraps protected ones with guard components:

```
/                    → LandingPage         (public)
/login               → LoginPage           (public)
/signup              → SignupPage          (public)
/destinations        → TripPlansPage       (public)
/destinations/:id    → DestinationPage     (public)
/packages            → TripPlansPage       (public)
/dashboard           → DashboardPage       (protected — must be logged in)
/booking/:packageId  → BookingPage         (protected — must be logged in)
/reviews/:destId     → ReviewPage          (protected — must be logged in)
/admin               → AdminPanel          (admin only — role must be "admin")
*                    → redirect to /
```

**ProtectedRoute**: If `user` is null in auth context, redirects to `/login`.

**AdminRoute**: If `user.role !== "admin"`, redirects to `/`.

### Component Structure

```
src/
├── main.jsx                  Entry point
├── App.jsx                   Route definitions + guard components
├── contexts/
│   └── AuthContext.jsx       Global auth state (login, logout, user)
├── services/
│   └── api.js                Mock service layer (all non-auth data)
├── data/
│   └── mockData.js           Static sample data for the frontend
├── pages/
│   ├── LandingPage.jsx       Hero, search, featured destinations
│   ├── LoginPage.jsx         Login form (mock auth)
│   ├── SignupPage.jsx         Signup form (real DB via /api/signup)
│   ├── TripPlansPage.jsx     Destinations + packages listing
│   ├── DestinationPage.jsx   10-tab detail view (attractions, food, etc.)
│   ├── BookingPage.jsx       3-step booking flow
│   ├── ReviewPage.jsx        Submit reviews for a destination
│   ├── DashboardPage.jsx     User's bookings, profile, reviews
│   └── AdminPanel.jsx        Admin management panel
└── components/
    ├── common/
    │   ├── Navbar.jsx        Top navigation bar
    │   └── Footer.jsx        Site footer
    ├── cards/                Reusable card components
    ├── forms/                Reusable form components
    └── admin/                Admin-specific components
```

### Vite Configuration

```js
// vite.config.js
server: {
  host: '0.0.0.0',
  port: 5000,
  allowedHosts: true,
  proxy: {
    '/api': {
      target: 'http://localhost:3001',  // forward to Express
      changeOrigin: true,
    },
  },
}
```

Any `fetch('/api/...')` call from React is silently forwarded by Vite to the Express server. The browser only ever talks to port 5000.

---

## 4. Database Connection & Backend

### Express Server (`server.js`)

The backend is a standalone Express 5 app. It connects to PostgreSQL using the `pg` library and the `DATABASE_URL` environment variable which Replit provides automatically.

```js
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})
```

`Pool` manages a pool of persistent connections to PostgreSQL. Each API request borrows a connection from the pool, runs the query, and returns the connection automatically.

### Why `ssl: { rejectUnauthorized: false }`?

Replit's managed PostgreSQL requires SSL but uses a self-signed certificate. This setting tells the pg client to use SSL encryption without verifying the certificate authority — required for Replit's database hosting.

### Database Tables

The PostgreSQL database has **8 normalized tables**:

| Table | Description |
|---|---|
| `users` | Registered users (name, email, password, role) |
| `destination` | Sikkim destinations (name, district, description, altitude, best season) |
| `attraction` | Tourist attractions linked to destinations |
| `accommodation` | Hotels and stays linked to destinations |
| `healthcare` | Healthcare facilities per destination |
| `tour_package` | Available tour packages with pricing and duration |
| `booking` | User bookings linking users to packages |
| `review` | User reviews for destinations with ratings |

Key relationships:
- `attraction`, `accommodation`, `healthcare` → reference `destination`
- `tour_package` → references `destination`
- `booking` → references `users` and `tour_package`
- `review` → references `users` and `destination`

---

## 5. API Routes

All routes are served by the Express backend on port 3001 and accessed via the `/api` prefix.

### POST `/api/signup`

Creates a new user account in PostgreSQL.

**Request body:**
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "password": "mypassword"
}
```

**Success response:**
```json
{
  "success": true,
  "user": {
    "user_id": 15,
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "role": "user",
    "created_at": "2026-03-25T17:41:22.872Z"
  }
}
```

**Error responses:**
- `400` — missing fields
- `409` — email already registered
- `500` — database error

**What happens in the database:**
```sql
-- Checks for duplicate email first
SELECT user_id FROM users WHERE email = $1

-- If clear, inserts the new user with role = 'user'
INSERT INTO users (name, email, password, role)
VALUES ($1, $2, $3, 'user')
RETURNING user_id, name, email, role, created_at
```

### POST `/api/login`

Authenticates an existing user against the database.

**Request body:**
```json
{
  "email": "priya@example.com",
  "password": "mypassword"
}
```

**Success response:**
```json
{
  "success": true,
  "user": {
    "user_id": 2,
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "role": "user",
    "created_at": "..."
  }
}
```

**Error responses:**
- `400` — missing fields
- `401` — invalid credentials
- `500` — database error

### GET `/api/health`

Returns `{ "status": "ok" }` — used to confirm the backend is running.

---

## 6. Authentication Flow

### Signup (real DB)

```
User fills SignupPage form
        │
        ▼
fetch('/api/signup', { name, email, password })
        │
        ▼  [Vite proxy]
Express POST /api/signup
        │
        ├─ Check duplicate email in PostgreSQL
        ├─ INSERT into users table with role='user'
        └─ Return user object
        │
        ▼
login(data.user)          ← sets user in AuthContext + localStorage
        │
        ▼
navigate('/dashboard')    ← React Router redirects user
```

### Session Persistence

`AuthContext` uses `localStorage` to persist the logged-in user across page refreshes:

```js
// On login
localStorage.setItem('sikkim_user', JSON.stringify(userData))

// On app load (useEffect)
const stored = localStorage.getItem('sikkim_user')
if (stored) setUser(JSON.parse(stored))

// On logout
localStorage.removeItem('sikkim_user')
```

This means a user stays logged in after closing and reopening the browser tab, until they explicitly log out.

### Login (currently mock)

The `LoginPage` currently uses `authService.login()` from `src/services/api.js`, which checks against the hardcoded `users` array in `mockData.js`. The real `POST /api/login` route exists in the backend and is ready to use.

**Demo credentials (mock only):**
- `admin@example.com` / `admin123` (role: admin)
- `priya@example.com` / `pass123` (role: user)

---

## 7. Data Flow: Mock vs Real DB

The frontend has two data layers:

| Layer | File | Used for | Backed by |
|---|---|---|---|
| Real API | `fetch('/api/...')` in page components | Signup | PostgreSQL via Express |
| Mock service | `src/services/api.js` | All other data (destinations, packages, bookings, reviews) | `src/data/mockData.js` |

This hybrid approach means the system is fully functional with realistic data while the real API integration is incrementally rolled out.

### Mock Service Pattern

Every service in `api.js` simulates a real API with a small artificial delay:

```js
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

export const destinationService = {
  getAll: async (filters = {}) => {
    await delay()              // simulates network latency
    let result = [...destinations]
    // apply filters...
    return result
  }
}
```

This makes it easy to later replace the mock calls with real `fetch('/api/destinations')` calls without changing the calling components.

---

## 8. Page & Route Map

| Page | Route | Auth | Data Source |
|---|---|---|---|
| LandingPage | `/` | Public | mockData (featured destinations) |
| LoginPage | `/login` | Public | mock authService |
| SignupPage | `/signup` | Public | **Real API** (`POST /api/signup`) |
| TripPlansPage | `/destinations`, `/packages` | Public | destinationService, packageService (mock) |
| DestinationPage | `/destinations/:id` | Public | destinationService.getById (mock) — 10 tabs |
| DashboardPage | `/dashboard` | Protected | bookingService, reviewService (mock) |
| BookingPage | `/booking/:packageId` | Protected | packageService, bookingService (mock) |
| ReviewPage | `/reviews/:destinationId` | Protected | reviewService (mock) |
| AdminPanel | `/admin` | Admin only | destinationService, packageService (mock) |

---

## 9. Running the Project

Two workflows must be running simultaneously:

### Workflow 1 — Frontend (Vite)

```bash
npm run dev
# Starts Vite on port 5000
# Proxies /api/* → localhost:3001
```

### Workflow 2 — Backend (Express)

```bash
node server.js
# Starts Express on port 3001
# Connects to PostgreSQL via DATABASE_URL
```

### Environment Variables

| Variable | Description | Set by |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | Replit (automatic) |

No manual `.env` file is needed — `DATABASE_URL` is injected by Replit's managed database.

---

## 10. Database Schema Summary

```sql
users
  user_id     SERIAL PRIMARY KEY
  name        VARCHAR(100) NOT NULL
  email       VARCHAR(150) UNIQUE NOT NULL
  password    VARCHAR(255) NOT NULL
  role        VARCHAR(20) DEFAULT 'user'    -- 'user' or 'admin'
  created_at  TIMESTAMP DEFAULT NOW()

destination
  destination_id   SERIAL PRIMARY KEY
  name             VARCHAR(100)
  district         VARCHAR(100)
  description      TEXT
  altitude_m       INT
  best_season      VARCHAR(100)
  image_url        TEXT

attraction
  attraction_id    SERIAL PRIMARY KEY
  destination_id   INT REFERENCES destination
  name             VARCHAR(150)
  type             VARCHAR(100)
  description      TEXT

accommodation
  accommodation_id  SERIAL PRIMARY KEY
  destination_id    INT REFERENCES destination
  name              VARCHAR(150)
  type              VARCHAR(100)      -- hotel, homestay, resort, etc.
  price_per_night   DECIMAL(10,2)
  rating            DECIMAL(2,1)

healthcare
  facility_id      SERIAL PRIMARY KEY
  destination_id   INT REFERENCES destination
  name             VARCHAR(150)
  type             VARCHAR(100)
  contact          VARCHAR(50)

tour_package
  package_id       SERIAL PRIMARY KEY
  destination_id   INT REFERENCES destination
  name             VARCHAR(150)
  description      TEXT
  price            DECIMAL(10,2)
  duration_days    INT
  max_people       INT

booking
  booking_id       SERIAL PRIMARY KEY
  user_id          INT REFERENCES users
  package_id       INT REFERENCES tour_package
  booking_date     DATE DEFAULT CURRENT_DATE
  travel_date      DATE
  number_of_people INT
  total_price      DECIMAL(10,2)
  status           VARCHAR(50) DEFAULT 'confirmed'

review
  review_id        SERIAL PRIMARY KEY
  user_id          INT REFERENCES users
  destination_id   INT REFERENCES destination
  rating           INT CHECK (rating BETWEEN 1 AND 5)
  comment          TEXT
  review_date      DATE DEFAULT CURRENT_DATE
```

---

*Last updated: March 2026*
