
let games = [
    {
        id: 1,
        title: "Grand Theft Auto V",
        cost: 600,
        genre: "Action",
        rate: 4.8,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
        info: "Легендарна гра про злочинний світ Лос-Сантоса."
    },
    {
        id: 2,
        title: "Cyberpunk 2077",
        cost: 900,
        genre: "RPG",
        rate: 4.5,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
        info: "Пригоди у похмурому майбутньому Найт-Сіті."
    },
    {
        id: 3,
        title: "The Witcher 3: Wild Hunt",
        cost: 500,
        genre: "RPG",
        rate: 4.9,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
        info: "Геральт з Рівії шукає дитя призначення у величезному світі."
    },
    {
        id: 4,
        title: "Red Dead Redemption 2",
        cost: 800,
        genre: "Action",
        rate: 4.9,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
        info: "Епічна історія про життя на Дикому Заході."
    },
    {
        id: 5,
        title: "Minecraft",
        cost: 400,
        genre: "Survival",
        rate: 4.7,
        img: "https://www.minecraft.net/content/dam/games/minecraft/key-art/Minecraft-Vanilla-PMP_Key-Art_1080x1080.jpg",
        info: "Будуйте, виживайте та досліджуйте нескінченні світи."
    },
    {
        id: 6,
        title: "Counter-Strike 2",
        cost: 0,
        genre: "Action",
        rate: 4.3,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
        info: "Наступний етап легендарного тактичного шутера."
    },
    {
        id: 7,
        title: "Dota 2",
        cost: 0,
        genre: "Strategy",
        rate: 4.2,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/570/header.jpg",
        info: "Найпопулярніша MOBA гра у світі."
    },
    {
        id: 8,
        title: "Fortnite",
        cost: 0,
        genre: "Action",
        rate: 4.4,
        img: "https://cdn2.unrealengine.com/26br-evergreens-social-1920x1080-928019310.jpg",
        info: "Королівська битва з будівництвом та яскравими івентами."
    },
    {
        id: 9,
        title: "Call of Duty: Warzone",
        cost: 0,
        genre: "Action",
        rate: 4.1,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1962660/header.jpg",
        info: "Масштабні битви в жанрі Battle Royale."
    },
    {
        id: 10,
        title: "Assassin’s Creed Valhalla",
        cost: 1100,
        genre: "Adventure",
        rate: 4.5,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2208920/header.jpg",
        info: "Станьте вікінгом та завоюйте Англію."
    },
    {
        id: 11,
        title: "Elden Ring",
        cost: 1500,
        genre: "RPG",
        rate: 4.9,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
        info: "Складна та прекрасна гра від творців Dark Souls."
    },
    {
        id: 12,
        title: "Hogwarts Legacy",
        cost: 1300,
        genre: "Adventure",
        rate: 4.8,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1438300/header.jpg",
        info: "Ваша власна історія у світі Гаррі Поттера."
    },
    {
        id: 13,
        title: "Resident Evil 4",
        cost: 1200,
        genre: "Survival",
        rate: 4.9,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg",
        info: "Рімейк культового хорору про виживання."
    },
    {
        id: 14,
        title: "God of War",
        cost: 850,
        genre: "Action",
        rate: 4.9,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
        info: "Кратос та Атрей у світі скандинавських міфів."
    },
    {
        id: 15,
        title: "FIFA 23",
        cost: 700,
        genre: "Sports",
        rate: 4.0,
        img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1811260/header.jpg",
        info: "Найкращий футбольний симулятор року."
    }
];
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
        if (u.length < 3) return alert("Логін короткий!");
        const newUser = { u, p, role: "user", ava: document.getElementById('inp-avatar').value || "https://i.pravatar.cc/150", library: [], wishlist: [], history: [] };
        users.push(newUser);
        saveData();
        toggleRegMode();
    } else {
        const user = users.find(x => x.u === u && x.p === p);
        if (user) { currentUser = user; loginSuccess(); } else alert("Помилка входу!");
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

// --- МОДАЛЬНЕ ВІКНО ДЕТАЛЕЙ (Твій новий код) ---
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

    // Показуємо модалку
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
    cart.forEach(g => { 
        currentUser.library.push(g.id); 
        currentUser.history.push({title: g.title, date: new Date().toLocaleDateString(), price: g.cost}); 
    });
    cart = []; 
    saveData(); 
    updateHeader(); 
    closeCart(); 
    alert("Дякуємо за покупку!");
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
    
    const g = { 
        id: Date.now(), 
        title: title, 
        cost: Number(document.getElementById('ad-cost').value), 
        genre: document.getElementById('ad-genre').value, 
        img: document.getElementById('ad-img').value, 
        info: document.getElementById('ad-info').value, 
        rate: 5.0 
    };
    games.push(g); 
    saveData(); 
    renderAdmin();
    alert("Гру додано!");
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

function closeCart() { document.getElementById('modal-cart').classList.add('hidden'); }
function logout() { location.reload(); }