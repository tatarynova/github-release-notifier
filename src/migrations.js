import pool from './db.js';

export async function runMigrations() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      repo VARCHAR(255) NOT NULL,
      confirmed BOOLEAN DEFAULT FALSE,
      token VARCHAR(255) UNIQUE NOT NULL,
      last_seen_tag VARCHAR(255),
      created_at TIMESTAMP DEFAULT NOW(),
      UNIQUE(email, repo)
    )
  `);
  console.log('Міграції виконано успішно');
}