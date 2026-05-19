USE vortex_db;

-- Видаляємо стару таблицю, якщо вона залишилась з тесту
DROP TABLE IF EXISTS games;

-- Створюємо правильну таблицю під твій JS-код
CREATE TABLE games (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    cost INT NOT NULL,
    genre VARCHAR(100),
    rate DECIMAL(3, 1),
    img TEXT,
    info TEXT
);

-- Наповнюємо базу твоїми 15 іграми
INSERT INTO games (title, cost, genre, rate, img, info) VALUES 
('Grand Theft Auto V', 600, 'Action', 4.8, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg', 'Легендарна гра про злочинний світ Лос-Сантоса.'),
('Cyberpunk 2077', 900, 'RPG', 4.5, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg', 'Пригоди у похмурому майбутньому Найт-Сіті.'),
('The Witcher 3: Wild Hunt', 500, 'RPG', 4.9, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg', 'Геральт з Рівії шукає дитя призначення у величезному світі.'),
('Red Dead Redemption 2', 800, 'Action', 4.9, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg', 'Епічна історія про життя на Дикому Заході.'),
('Minecraft', 400, 'Survival', 4.7, 'https://www.minecraft.net/content/dam/games/minecraft/key-art/Minecraft-Vanilla-PMP_Key-Art_1080x1080.jpg', 'Будуйте, виживайте та досліджуйте нескінченні світи.'),
('Counter-Strike 2', 0, 'Action', 4.3, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/header.jpg', 'Наступний етап legendaрного тактичного шутера.'),
('Dota 2', 0, 'Strategy', 4.2, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/570/header.jpg', 'Найпопулярніша MOBA гра у світі.'),
('Fortnite', 0, 'Action', 4.4, 'https://cdn2.unrealengine.com/26br-evergreens-social-1920x1080-928019310.jpg', 'Королівська битва з будівництвом та яскравими івентами.'),
('Call of Duty: Warzone', 0, 'Action', 4.1, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1962660/header.jpg', 'Масштабні битви в жанрі Battle Royale.'),
('Assassin’s Creed Valhalla', 1100, 'Adventure', 4.5, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2208920/header.jpg', 'Станьте вікінгом та завоюйте Англію.'),
('Elden Ring', 1500, 'RPG', 4.9, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg', 'Складна та прекрасна гра від творців Dark Souls.'),
('Hogwarts Legacy', 1300, 'Adventure', 4.8, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1438300/header.jpg', 'Ваша власна історія у світі Гаррі Поттера.'),
('Resident Evil 4', 1200, 'Survival', 4.9, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg', 'Рімейк культового хорору про виживання.'),
('God of War', 850, 'Action', 4.9, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg', 'Кратос та Атрей у світі скандинавських міфів.'),
('FIFA 23', 700, 'Sports', 4.0, 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1811260/header.jpg', 'Найкращий футбольний симулятор року.');