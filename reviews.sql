USE vortex_db;

CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,  -- Унікальний номер відгуку (паспорт)
    user_id INT,                        -- Хто залишив відгук
    game_id INT,                        -- До якої гри відгук
    text_content TEXT,                  -- Сам текст відгуку
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Дата і час написання
);