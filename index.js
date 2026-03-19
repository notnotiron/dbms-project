const { Client } = require("pg");

async function queryDatabase() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log("Connected to database");

    const result = await client.query(
      "SELECT * FROM destination ORDER BY destination_id",
    );

    console.log("Destinations:");
    return result.rows;
  } catch (error) {
    console.error("Database error:", error);
  } finally {
    await client.end();
  }
}

queryDatabase()
  .then((rows) => console.log(rows))
  .catch((err) => console.error(err));
