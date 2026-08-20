const path = require("path");
require("dotenv").config({
  path: path.join(__dirname, "../.env"),
});

const { Pool } = require("pg");

console.log("DB password loaded:", !!process.env.DB_PASSWORD);
console.log("DB password type:", typeof process.env.DB_PASSWORD);

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 5432,
});

pool.on("connect", () => {
  console.log("PostgreSQL connected successfully!");
});

pool.on("error", (error) => {
  console.error("PostgreSQL connection error:", error);
});

module.exports = pool;