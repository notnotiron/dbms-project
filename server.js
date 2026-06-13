import express from "express";
import pkg from "pg";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { existsSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const { Pool } = pkg;
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// ─── AUTH ────────────────────────────────────────────────────

app.post("/api/signup", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ success: false, error: "All fields are required" });
  try {
    const dup = await pool.query("SELECT user_id FROM users WHERE email=$1", [email]);
    if (dup.rows.length > 0)
      return res.status(409).json({ success: false, error: "Email already in use" });
    const r = await pool.query(
      "INSERT INTO users (name,email,password,role) VALUES ($1,$2,$3,'user') RETURNING user_id,name,email,role,created_at",
      [name, email, password]
    );
    res.json({ success: true, user: r.rows[0] });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, error: "Email and password required" });
  try {
    const r = await pool.query(
      "SELECT user_id,name,email,role,created_at FROM users WHERE email=$1 AND password=$2",
      [email, password]
    );
    if (r.rows.length === 0)
      return res.status(401).json({ success: false, error: "Invalid email or password" });
    res.json({ success: true, user: r.rows[0] });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

// ─── DESTINATIONS ─────────────────────────────────────────────

app.get("/api/destinations", async (req, res) => {
  const { search, district, season } = req.query;
  try {
    let query = "SELECT * FROM destination WHERE 1=1";
    const params = [];
    if (search) {
      params.push(`%${search}%`);
      query += ` AND (name ILIKE $${params.length} OR district ILIKE $${params.length} OR description ILIKE $${params.length})`;
    }
    if (district) {
      params.push(district);
      query += ` AND district = $${params.length}`;
    }
    if (season) {
      params.push(`%${season}%`);
      query += ` AND best_season ILIKE $${params.length}`;
    }
    query += " ORDER BY destination_id";
    const r = await pool.query(query, params);
    res.json(r.rows);
  } catch (err) {
    console.error("Destinations error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/api/destinations/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [dest, attractions, accommodations, healthcare, packages, reviews] = await Promise.all([
      pool.query("SELECT * FROM destination WHERE destination_id=$1", [id]),
      pool.query("SELECT * FROM attraction WHERE destination_id=$1 ORDER BY attraction_id", [id]),
      pool.query("SELECT * FROM accommodation WHERE destination_id=$1 ORDER BY rating DESC", [id]),
      pool.query("SELECT * FROM healthcare WHERE destination_id=$1 ORDER BY healthcare_id", [id]),
      pool.query("SELECT * FROM tour_package WHERE destination_id=$1 ORDER BY price", [id]),
      pool.query(
        `SELECT r.*, u.name as user_name
         FROM review r JOIN users u ON r.user_id=u.user_id
         WHERE r.destination_id=$1 ORDER BY r.review_date DESC`,
        [id]
      ),
    ]);
    if (dest.rows.length === 0) return res.status(404).json({ error: "Destination not found" });
    const avgRating = reviews.rows.length
      ? (reviews.rows.reduce((s, r) => s + r.rating, 0) / reviews.rows.length).toFixed(1)
      : null;
    res.json({
      ...dest.rows[0],
      attractions: attractions.rows,
      accommodations: accommodations.rows,
      healthcare: healthcare.rows,
      packages: packages.rows,
      reviews: reviews.rows,
      avg_rating: avgRating,
      reviews_count: reviews.rows.length,
    });
  } catch (err) {
    console.error("Destination detail error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

// ─── PACKAGES ─────────────────────────────────────────────────

app.get("/api/packages", async (req, res) => {
  const { minPrice, maxPrice, minDays, maxDays, destinationId, search } = req.query;
  try {
    let query = `
      SELECT tp.*, d.name as destination_name, d.district
      FROM tour_package tp
      JOIN destination d ON tp.destination_id = d.destination_id
      WHERE 1=1`;
    const params = [];
    if (minPrice !== undefined) { params.push(Number(minPrice)); query += ` AND tp.price >= $${params.length}`; }
    if (maxPrice !== undefined) { params.push(Number(maxPrice)); query += ` AND tp.price <= $${params.length}`; }
    if (minDays !== undefined) { params.push(Number(minDays)); query += ` AND tp.duration_days >= $${params.length}`; }
    if (maxDays !== undefined) { params.push(Number(maxDays)); query += ` AND tp.duration_days <= $${params.length}`; }
    if (destinationId) { params.push(Number(destinationId)); query += ` AND tp.destination_id = $${params.length}`; }
    if (search) { params.push(`%${search}%`); query += ` AND (tp.name ILIKE $${params.length} OR d.name ILIKE $${params.length})`; }
    query += " ORDER BY tp.price";
    const r = await pool.query(query, params);
    res.json(r.rows);
  } catch (err) {
    console.error("Packages error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/api/packages/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const r = await pool.query(
      `SELECT tp.*, d.name as destination_name, d.district, d.description as destination_description
       FROM tour_package tp
       JOIN destination d ON tp.destination_id = d.destination_id
       WHERE tp.package_id = $1`,
      [id]
    );
    if (r.rows.length === 0) return res.status(404).json({ error: "Package not found" });
    const pkg = r.rows[0];
    res.json({
      ...pkg,
      destination: { name: pkg.destination_name, district: pkg.district },
    });
  } catch (err) {
    console.error("Package detail error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

// ─── BOOKINGS ─────────────────────────────────────────────────

app.post("/api/bookings", async (req, res) => {
  const { user_id, package_id, number_of_people, total_price, travel_date } = req.body;
  if (!user_id || !package_id || !number_of_people || !total_price)
    return res.status(400).json({ success: false, error: "Missing required booking fields" });
  try {
    const r = await pool.query(
      `INSERT INTO booking (user_id, package_id, number_of_people, total_price, status)
       VALUES ($1, $2, $3, $4, 'confirmed')
       RETURNING *`,
      [user_id, package_id, number_of_people, total_price]
    );
    res.json({ success: true, booking: r.rows[0] });
  } catch (err) {
    console.error("Booking error:", err.message);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

app.get("/api/bookings/user/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const r = await pool.query(
      `SELECT b.*, tp.name as package_name, tp.duration_days,
              d.name as destination_name, d.destination_id
       FROM booking b
       JOIN tour_package tp ON b.package_id = tp.package_id
       JOIN destination d ON tp.destination_id = d.destination_id
       WHERE b.user_id = $1
       ORDER BY b.booking_date DESC`,
      [userId]
    );
    res.json(r.rows);
  } catch (err) {
    console.error("User bookings error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

app.put("/api/bookings/:id/cancel", async (req, res) => {
  const { id } = req.params;
  try {
    const r = await pool.query(
      "UPDATE booking SET status='cancelled' WHERE booking_id=$1 RETURNING *",
      [id]
    );
    if (r.rows.length === 0) return res.status(404).json({ error: "Booking not found" });
    res.json({ success: true, booking: r.rows[0] });
  } catch (err) {
    console.error("Cancel booking error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

// ─── REVIEWS ──────────────────────────────────────────────────

app.get("/api/reviews/destination/:destinationId", async (req, res) => {
  const { destinationId } = req.params;
  try {
    const r = await pool.query(
      `SELECT r.*, u.name as user_name
       FROM review r JOIN users u ON r.user_id = u.user_id
       WHERE r.destination_id = $1
       ORDER BY r.review_date DESC`,
      [destinationId]
    );
    res.json(r.rows);
  } catch (err) {
    console.error("Reviews error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/api/reviews/user/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const r = await pool.query(
      `SELECT r.*, d.name as destination_name
       FROM review r JOIN destination d ON r.destination_id = d.destination_id
       WHERE r.user_id = $1
       ORDER BY r.review_date DESC`,
      [userId]
    );
    res.json(r.rows);
  } catch (err) {
    console.error("User reviews error:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/api/reviews", async (req, res) => {
  const { user_id, destination_id, rating, comment } = req.body;
  if (!user_id || !destination_id || !rating)
    return res.status(400).json({ success: false, error: "Missing required review fields" });
  if (rating < 1 || rating > 5)
    return res.status(400).json({ success: false, error: "Rating must be between 1 and 5" });
  try {
    const r = await pool.query(
      `INSERT INTO review (user_id, destination_id, rating, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [user_id, destination_id, rating, comment || ""]
    );
    const withUser = await pool.query(
      "SELECT r.*, u.name as user_name FROM review r JOIN users u ON r.user_id=u.user_id WHERE r.review_id=$1",
      [r.rows[0].review_id]
    );
    res.json({ success: true, review: withUser.rows[0] });
  } catch (err) {
    console.error("Review error:", err.message);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

// ─── HEALTH ───────────────────────────────────────────────────

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

// ─── SERVE FRONTEND (production build) ───────────────────────

const distPath = join(__dirname, "dist");
if (existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get("*", (_req, res) => {
    res.sendFile(join(distPath, "index.html"));
  });
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Express API running on port ${PORT}`);
});
