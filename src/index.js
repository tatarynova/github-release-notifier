import express from 'express';

const app = express();
const PORT = 3000;

// Дозволяємо серверу читати JSON з тіла запиту
app.use(express.json());

// Перший маршрут — просто відповідає "Привіт"
app.get('/', (req, res) => {
  res.json({ message: 'Сервер працює!' });
});

app.get('/hello', (req, res) => {
  res.json({ message: 'Привіт від мого першого API!' });
});

// Запускаємо сервер
app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});

