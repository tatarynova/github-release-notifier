import { sendConfirmationEmail } from '../services/mailer.js';
import { Router } from 'express';
import crypto from 'crypto';
import pool from '../db.js';
import { checkRepoExists } from '../services/github.js';

const router = Router();

// POST /api/subscribe
router.post('/subscribe', async (req, res) => {
  try {
    const { email, repo } = req.body;

    // input validation
    if (!email || !repo) {
      return res.status(400).json({ message: 'Email and repo are required' });
    }

    // checking format and existence of the repository
    const { valid, exists } = await checkRepoExists(repo);

    if (!valid) {
      return res.status(400).json({ message: 'Invalid repo format. Use owner/repo' });
    }

    if (!exists) {
      return res.status(404).json({ message: 'Repository not found on GitHub' });
    }

    // generating a unique token
    const token = crypto.randomUUID();

    // storing the subscription in the database
    await pool.query(
      `INSERT INTO subscriptions (email, repo, token) VALUES ($1, $2, $3)`,
      [email, repo, token]
    );

    await sendConfirmationEmail(email, repo, token);
    res.status(200).json({ message: 'Subscription successful. Confirmation email sent.' });

  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Email already subscribed to this repository' });
    }
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/confirm/:token
router.get('/confirm/:token', async (req, res) => {
  try {
    const { token } = req.params;

    if (!token) {
      return res.status(400).json({ message: 'Invalid token' });
    }

    const result = await pool.query(
      `UPDATE subscriptions SET confirmed = true WHERE token = $1 RETURNING *`,
      [token]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Token not found' });
    }

    res.status(200).json({ message: 'Subscription confirmed successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/unsubscribe/:token
router.get('/unsubscribe/:token', async (req, res) => {
  try {
    const { token } = req.params;

    if (!token) {
      return res.status(400).json({ message: 'Invalid token' });
    }

    const result = await pool.query(
      `DELETE FROM subscriptions WHERE token = $1 RETURNING *`,
      [token]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Token not found' });
    }

    res.status(200).json({ message: 'Unsubscribed successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/subscriptions
router.get('/subscriptions', async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: 'Invalid email' });
    }

    const result = await pool.query(
      `SELECT email, repo, confirmed, last_seen_tag FROM subscriptions WHERE email = $1`,
      [email]
    );

    res.status(200).json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;