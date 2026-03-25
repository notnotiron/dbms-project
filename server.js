import express from "express";
import pkg from "pg";
import cors from "cors";

const { Pool } = pkg;

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect to Replit PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// signup route
app.post("/signup", async (req, res) => {
  console.log("Signup request received:", req.body);

  const { name, email, password } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1,$2,$3) RETURNING *",
      [name, email, password]
    );

    console.log("User inserted:", result.rows[0]);

    res.json({
      success: true,
      user: result.rows[0],
    });

  } catch (err) {
    console.error("DATABASE ERROR FULL:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

// health check route (for testing)
app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});