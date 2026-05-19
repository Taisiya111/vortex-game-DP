const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Налаштування підключення до MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',            // Твоє ім'я в MySQL (зазвичай root)
  password: 'password',   //  ПАРОЛЬ від MySQL
  database: 'vortex_db'   //  НАЗВА  БАЗИ ДАНИХ
});

// Перевірка підключення
db.connect((err) => {
  if (err) {
    console.error('Помилка підключення до MySQL ❌:', err.message);
    return;
  }
  console.log('Ура! Сервер успішно підключено до MySQL 🎉');
});
// Маршрут для отримання всіх ігор з бази даних
app.get('/api/games', (req, res) => {
  const sql = 'SELECT * FROM games';
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Помилка запиту до БД:", err);
      return res.status(500).json({ error: "Помилка бази даних" });
    }
    // Відправляємо масив ігор назад на сайт
    res.json(results);
  });
});

// Простий тест для перевірки зв'язку в браузері
app.get('/test', (req, res) => {
  res.send('Бекенд працює, зв\'язок є!');
});
// Маршрут для реєстрації нового користувача
app.post('/api/register', (req, res) => {
    const { username, email, password } = req.body;

    // Перевіряємо, чи всі поля заповнені
    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Будь ласка, заповніть усі поля!' });
    }
    
    const sql = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            // Перевірка на дублікат логіна або email
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Користувач з таким логіном або email вже існує!' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Реєстрація успішна!', userId: result.insertId });
    });
});

// Маршрут для оформлення покупки (додавання гри в бібліотеку)
app.post('/api/checkout', (req, res) => {
    const { userId, cartItems } = req.body; // Приймаємо ID юзера та масив ігор з кошика

    if (!userId || !cartItems || cartItems.length === 0) {
        return res.status(400).json({ error: 'Кошик порожній або користувач не авторизований!' });
    }

    // Готуємо масив масивів для масової вставки в БД
    const values = cartItems.map(game => [userId, game.id, game.cost]);

    const sql = 'INSERT INTO orders (user_id, game_id, price) VALUES ?';
    db.query(sql, [values], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Покупку успішно збережено в MySQL!' });
    });
});


// Запуск сервера на порту 5000
app.listen(5000, () => {
  console.log('Сервер запущено на порту 5000 🚀');
});

// Маршрут для додавання нової гри адміном в MySQL
app.post('/api/games', (req, res) => {
    const { title, cost, genre, img, info, rate } = req.body;
    
    if (!title) {
        return res.status(400).json({ error: "Назва гри обов'язкова!" });
    }

    const sql = 'INSERT INTO games (title, cost, genre, img, info, rate) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [title, cost, genre, img, info, rate || 5.0], (err, result) => {
        if (err) {
            console.error("Помилка додавання гри в БД:", err);
            return res.status(500).json({ error: "Помилка бази даних" });
        }
        res.json({ message: "Гру успішно додано в MySQL!", gameId: result.insertId });
    });
});