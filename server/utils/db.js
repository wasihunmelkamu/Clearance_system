import pkg from "pg";
const { Pool } = pkg;
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL+ "?sslmode=require",
  ssl: {
    rejectUnauthorized: false,
  },
  family: 4,
});

export { pool };

pool.connect((err) => {
  if (err) {
    console.log(err);
  }
});
console.log("DB URL existss:", !!process.env.DATABASE_URL);
