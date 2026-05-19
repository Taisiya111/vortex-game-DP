USE vortex_db;
-- Робимо так, щоб рейтинг автоматично ставав 5.0, якщо його не вказали
ALTER TABLE games 
MODIFY COLUMN rate DECIMAL(3,1) DEFAULT 5.0;

-- Робимо так, щоб ціна за замовчуванням була 0, якщо адмін нічого не ввів
ALTER TABLE games 
MODIFY COLUMN cost INT DEFAULT 0;