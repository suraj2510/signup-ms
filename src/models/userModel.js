// DB schema (Postgres/Cosmos)
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function createUserMetadata(userId, email, phone, status = 'PENDING') {
  const result = await pool.query(
    `INSERT INTO users (user_id, email, phone, status)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [userId, email, phone, status]
  );
  return result.rows[0];
}

async function activateUser(userId) {
  await pool.query(
    `UPDATE users SET status = 'ACTIVE' WHERE user_id = $1`,
    [userId]
  );
}

module.exports = { createUserMetadata, activateUser };
