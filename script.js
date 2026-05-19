let games = [];
let users = JSON.parse(localStorage.getItem('vortex_users')) || [
    { u: "admin", p: "1234", role: "admin", ava: "https://cdn-icons-png.flaticon.com/512/6024/6024190.png", library: [], wishlist: [], history: [] }
];

let currentUser = null;
let cart = [];
let isRegMode = false;
let currentGameId = null; // Для відстеження відкритої гри в модалці

// --- АВТОРИЗАЦІЯ ТА НАВІГАЦІЯ ---
function toggleRegMode() {
    isRegMode = !isRegMode;
    document.getElementById('auth-mode-title').innerText = isRegMode ? "РЕЄСТРАЦІЯ" : "АВТОРИЗАЦІЯ";
    document.getElementById('reg-fields').classList.toggle('hidden');
    document.getElementById('btn-auth').innerText = isRegMode ? "ЗАРЕЄСТРУВАТИСЬ" : "УВІЙТИ";
    document.getElementById('toggle-link').innerText = isRegMode ? "Вже є акаунт? Увійти" : "Немає акаунта? Створити";
}

function authAction() {
    const u = document.getElementById('inp-user').value;
    const p = document.getElementById('inp-pass').value;

    if (isRegMode) {
        // --- РЕЖИМ РЕЄСТРАЦІЇ ---
        if (u.length < 3) return alert("Логін занадто короткий!");
        
        const avatar = document.getElementById('inp-avatar').value || "https://i.pravatar.cc/150";

        // Відправляємо дані на наш сервер Node.js
        fetch('http://localhost:5000/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                username: u, 
                email: u + "@vortex.com", // Тимчасово генеруємо email, бо в інпутах сайту його немає
                password: p 
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert(data.error); // Якщо такий юзер уже є в базі, сервер поверне помилку
            } else {
                alert("Чудово! Реєстрація успішна!");
                
                // Зберігаємо також локально для підтримки працездатності старого коду профілю
                const newUser = { u, p, role: "user", ava: avatar, library: [], wishlist: [], history: [] };
                users.push(newUser);
                saveData();
                
                toggleRegMode(); // Перемикаємо вікно на режим Входу
            }
        })
        .catch(err => console.error('Помилка реєстрації на сервері:', err));

    } else {
        // --- РЕЖИМ ВХОДУ (Авторизація) ---
        const user = users.find(x => x.u === u && x.p === p);
        if (user) { 
            currentUser = user; 
            loginSuccess(); 
        } else {
            alert("Помилка входу! Перевірте логін або пароль.");
        }
    }
}

function loginSuccess() {
    document.getElementById('screen-login').classList.add('hidden');
    document.getElementById('screen-main').classList.remove('hidden');
    updateHeader();
    navigate('store');
    if (currentUser.role === 'admin') document.getElementById('admin-link').classList.remove('hidden');
}

function updateHeader() {
    document.getElementById('header-ava').src = currentUser.ava;
    document.getElementById('header-name').innerText = currentUser.u;
    document.getElementById('wish-count').innerText = currentUser.wishlist.length;
    document.getElementById('cart-count').innerText = cart.length;
}

function navigate(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById('page-' + pageId).classList.remove('hidden');
    if (pageId === 'store') renderStore(games);
    if (pageId === 'profile') renderProfile();
    if (pageId === 'admin') renderAdmin();
}

// --- МАГАЗИН ТА КАТАЛОГ ---
function renderStore(data) {
    const grid = document.getElementById('catalog-grid');
    grid.innerHTML = data.map(g => `
        <div class="game-card">
            <img src="${g.img}" onclick="openDetails(${g.id})" style="cursor:pointer">
            <div class="game-card-content">
                <h4 onclick="openDetails(${g.id})" style="cursor:pointer">${g.title}</h4>
                <div class="game-meta">⭐ ${g.rate} | ${g.genre}</div>
                <div class="game-price-row">
                    <span class="price">${g.cost} ₴</span>
                    <div>
                        <button class="neon-btn" onclick="addToCart(${g.id})">🛒</button>
                        <button class="neon-btn" style="background:#333; color:white" onclick="toggleWish(${g.id})">
                            ${currentUser.wishlist.includes(g.id) ? '❤' : '♡'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// МОДАЛЬНЕ ВІКНО ДЕТАЛЕЙ
function openDetails(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;

    currentGameId = gameId;

    // Заповнюємо дані в модалці
    document.getElementById('det-img').src = game.img;
    document.getElementById('det-title').innerText = game.title;
    document.getElementById('det-genre').innerText = game.genre;
    document.getElementById('det-rate').innerText = game.rate;
    document.getElementById('det-description').innerText = game.info || "Опис для цієї гри скоро з'явиться. Пориньте у незабутню атмосферу вже зараз!";
    document.getElementById('det-cost').innerText = game.cost === 0 ? "FREE" : game.cost + " ₴";

    document.getElementById('review-input').value = '';
    document.getElementById('modal-details').classList.remove('hidden');
}

function closeDetails() {
    document.getElementById('modal-details').classList.add('hidden');
}

function buyFromDetails() {
    if (currentGameId) {
        addToCart(currentGameId);
        closeDetails();
    }
}

// --- ФІЛЬТРИ ТА КОШИК ---
function filterGames() {
    const text = document.getElementById('search-inp').value.toLowerCase();
    const genre = document.getElementById('filter-genre').value;
    const filtered = games.filter(g => g.title.toLowerCase().includes(text) && (genre === 'all' || g.genre === genre));
    renderStore(filtered);
}

function sortGames(criteria) {
    let sorted = [...games];
    if (criteria === 'rate') sorted.sort((a,b) => b.rate - a.rate);
    else sorted.sort((a,b) => a.cost - b.cost);
    renderStore(sorted);
}

function addToCart(id) {
    if (currentUser.library.includes(id)) return alert("Вже є в бібліотеці!");
    const game = games.find(g => g.id === id);
    if (!cart.find(x => x.id === id)) {
        cart.push(game);
        alert("Додано в кошик!");
    }
    updateHeader();
}

function openCart() {
    const box = document.getElementById('cart-items');
    box.innerHTML = cart.map((g, i) => `<div style="display:flex; justify-content:space-between; margin-bottom:10px;"><span>${g.title}</span><span>${g.cost} ₴</span></div>`).join('');
    document.getElementById('cart-total').innerText = cart.reduce((s, g) => s + g.cost, 0);
    document.getElementById('modal-cart').classList.remove('hidden');
}

function checkout() {
    if (cart.length === 0) return alert("Кошик порожній!");

    // Перевіряємо, чи користувач увійшов в акаунт
    if (!currentUser) {
        return alert("Будь ласка, авторизуйтеся перед покупкою!");
    }

    // Безпечно беремо ID користувача з бази або ставимо 1 для тесту
    const userId = currentUser.id || 1; 

    // Відправляємо замовлення на сервер
    fetch('http://localhost:5000/api/checkout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            userId: userId,
            cartItems: cart
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Сервер повернув помилку при збереженні замовлення');
        }
        return response.json();
    })
    .then(data => {
        if (data.error) {
            alert(data.error);
        } else {
            // Оновлюємо локальну бібліотеку та історію
            if (!currentUser.library) currentUser.library = [];
            if (!currentUser.history) currentUser.history = [];

            cart.forEach(g => { 
                currentUser.library.push(g.id); 
                currentUser.history.push({
                    title: g.title, 
                    date: new Date().toLocaleDateString(), 
                    price: g.cost
                }); 
            });
            
            cart = []; 
            saveData(); 
            updateHeader(); 
            closeCart(); 
            alert("Дякуємо за покупку! Дані успішно збережено в MySQL 🎉");
        }
    })
    .catch(err => {
        console.error('Помилка при оформленні покупки:', err);
        alert("Не вдалося зв'язатися з сервером. Перевірте, чи запущений Node.js сервер у терміналі!");
    });
}
// --- ПРОФІЛЬ ТА АДМІНКА ---
function renderProfile() {
    document.getElementById('prof-ava').src = currentUser.ava;
    document.getElementById('prof-name').innerText = currentUser.u;
    document.getElementById('prof-role').innerText = currentUser.role === 'admin' ? "Адміністратор" : "Гравець";
    const libGrid = document.getElementById('library-grid');
    const myGames = games.filter(g => currentUser.library.includes(g.id));
    libGrid.innerHTML = myGames.map(g => `<div class="game-card"><img src="${g.img}"><h4>${g.title}</h4></div>`).join('');
}

function toggleWish(id) {
    const idx = currentUser.wishlist.indexOf(id);
    if (idx > -1) currentUser.wishlist.splice(idx, 1); else currentUser.wishlist.push(id);
    saveData(); updateHeader(); renderStore(games);
}
function adminAddGame() {
    const title = document.getElementById('ad-title').value;
    if (!title) return alert("Введіть назву!");
    
    const newGame = { 
        title: title, 
        cost: Number(document.getElementById('ad-cost').value) || 0, 
        genre: document.getElementById('ad-genre').value, 
        img: document.getElementById('ad-img').value || "https://via.placeholder.com/150", 
        info: document.getElementById('ad-info').value || "", 
        rate: 5.0 
    };

    // Відправляємо нову гру на бекенд, який запише її в MySQL
    fetch('http://localhost:5000/api/games', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newGame)
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert(data.error);
        } else {
            alert("Гру успішно додано в базу даних MySQL! 🎉");
            
            // Очищаємо поля форми
            document.getElementById('ad-title').value = '';
            document.getElementById('ad-cost').value = '';
            document.getElementById('ad-img').value = '';
            document.getElementById('ad-info').value = '';

            // Заново завантажуємо оновлений список ігор з бази, щоб гра з'явилася на сайті
            if (typeof fetchGamesFromServer === 'function') {
                fetchGamesFromServer();
            }
            renderAdmin();
        }
    })
    .catch(err => {
        console.error('Помилка при додаванні гри:', err);
        alert("Не вдалося зберегти гру на сервері. Перевірте, чи запущений сервер!");
    });
}

function renderAdmin() {
    document.getElementById('st-users').innerText = users.length;
    document.getElementById('st-sales').innerText = users.reduce((s, u) => s + u.library.length, 0);
}

// --- СИСТЕМНІ ФУНКЦІЇ ---
function saveData() { 
    localStorage.setItem('vortex_games', JSON.stringify(games)); 
    localStorage.setItem('vortex_users', JSON.stringify(users)); 
}
function closeCart() {
    document.getElementById('modal-cart').classList.add('hidden');
}


function fetchGamesFromServer() {
    fetch('http://localhost:5000/api/games')
        .then(response => {
            if (!response.ok) throw new Error('Помилка мережі');
            return response.json();
        })
        .then(data => {
            games = data; // Записуємо отримані з бази ігри в наш порожній масив
            console.log("Ігри успішно завантажені з MySQL:", games);
            
            // Запускаємо малювання карток на екрані
            if (typeof renderStore === 'function') {
                renderStore(games);
            }
        })
        .catch(err => console.error("Не вдалося завантажити ігри:", err));
}
function logoutAction() {
    currentUser = null;
    cart = [];
    document.getElementById('screen-main').classList.add('hidden');
    document.getElementById('screen-login').classList.remove('hidden');
    document.getElementById('admin-link').classList.add('hidden');
    document.getElementById('inp-user').value = '';
    document.getElementById('inp-pass').value = '';
    alert("Ви вийшли з акаунта!");
}
// Автоматично запускаємо завантаження при відкритті сайту
document.addEventListener('DOMContentLoaded', fetchGamesFromServer);