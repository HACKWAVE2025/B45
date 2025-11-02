const { Pool } = require("pg");
// import dotenv from "dotenv";
// dotenv.config();

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "Sweety",
  database: "biolens",
});

module.exports = pool;
