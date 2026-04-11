import cron from 'node-cron';
import pool from '../db.js';
import { getLatestRelease } from './github.js';
import { sendReleaseEmail } from './mailer.js';

export function startScanner() {
  // run every 10 minutes
  cron.schedule('*/10 * * * *', async () => {
    console.log('Scanner: перевіряємо нові релізи...');

    try {
      // get all confirmed subscriptions
      const result = await pool.query(
        `SELECT * FROM subscriptions WHERE confirmed = true`
      );

      for (const subscription of result.rows) {
        try {
          const latestTag = await getLatestRelease(subscription.repo);

          if (!latestTag) continue;

          // if the latest tag is different from the last seen tag, send an email and update the last seen tag
          if (latestTag !== subscription.last_seen_tag) {
            await sendReleaseEmail(
              subscription.email,
              subscription.repo,
              latestTag,
              subscription.token
            );

            // update last seen tag in the database
            await pool.query(
              `UPDATE subscriptions SET last_seen_tag = $1 WHERE id = $2`,
              [latestTag, subscription.id]
            );

            console.log(`Scanner: надіслано сповіщення для ${subscription.email} про ${subscription.repo}@${latestTag}`);
          }
        } catch (err) {
          console.error(`Scanner: помилка для ${subscription.repo}:`, err.message);
        }
      }
    } catch (err) {
      console.error('Scanner: критична помилка:', err);
    }
  });

  console.log('Scanner запущено — перевірка кожні 10 хвилин');
}