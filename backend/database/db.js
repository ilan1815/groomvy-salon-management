const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "groomvy",
  password: "zora",
  port: 5432,
});

pool.on("connect", () => {
  console.log("PostgreSQL connected successfully!");
});

pool.on("error", (error) => {
  console.error("PostgreSQL connection error:", error);
});

module.exports = pool;