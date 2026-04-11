import { startScanner } from './services/scanner.js';
import express from 'express';
import 'dotenv/config';
import { runMigrations } from './migrations.js';
import subscriptionRoutes from './routes/subscriptions.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', subscriptionRoutes);

runMigrations().then(() => {
  startScanner();
  app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Помилка міграцій:', err);
  process.exit(1);
});

