import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000
});

// Always use parameterized queries ($1, $2, ...) — never string-concatenate
// user input into SQL. This is what prevents SQL injection.
export async function query(text, params) {
  return pool.query(text, params);
}
