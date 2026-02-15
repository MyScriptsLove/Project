// JavaScript для Epic Games Store

// ========== КАРУСЕЛЬ ==========
class Carousel {
    constructor() {
        this.currentSlide = 0;
        this.slides = [
            {
                label: "БЕЗКОШТОВНО",
                title: "Red Dead Redemption",
                desc: "Артур Морган та банда Датча ван дер Лінде змушені тікати від закону в самому серці Америки.",
                icon: "🤠",
                btnText: "Отримати безкоштовно"
            },
            {
                label: "НОВИНКА",
                title: "Crimson Desert",
                desc: "Відкритий світ, епічні битви та захоплююча історія в новій грі від Pearl Abyss.",
                icon: "⚔️",
                btnText: "Придбати"
            },
            {
                label: "ЗНИЖКА 50%",
                title: "Grand Theft Auto V",
                desc: "Три унікальні історії, неймовірний відкритий світ Лос-Сантоса.",
                icon: "🚗",
                btnText: "Купити зі знижкою"
            }
        ];
        
        this.init();
    }
    
    init() {
        this.updateCarousel();
        this.initDots();
        this.startAutoPlay();
    }
    
    updateCarousel() {
        const slide = this.slides[this.currentSlide];
        const carousel = document.querySelector('.carousel-item');
        if (!carousel) return;
        
        carousel.innerHTML = `
            <div class="carousel-content">
                <div class="carousel-label">${slide.label}</div>
                <h1 class="carousel-title">${slide.title}</h1>
                <p class="carousel-desc">${slide.desc}</p>
                <button class="carousel-btn" onclick="window.gameInteract('${slide.title}')">${slide.btnText}</button>
            </div>
            <div class="carousel-image">${slide.icon}</div>
        `;
        
        this.updateDots();
    }
    
    initDots() {
        const nav = document.querySelector('.carousel-nav');
        if (!nav) return;
        
        nav.innerHTML = this.slides.map((_, index) => 
            `<div class="carousel-dot ${index === this.currentSlide ? 'active' : ''}" data-slide="${index}"></div>`
        ).join('');
        
        nav.querySelectorAll('.carousel-dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                this.currentSlide = parseInt(e.target.dataset.slide);
                this.updateCarousel();
            });
        });
    }
    
    updateDots() {
        const dots = document.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }
    
    startAutoPlay() {
        setInterval(() => {
            this.currentSlide = (this.currentSlide + 1) % this.slides.length;
            this.updateCarousel();
        }, 8000);
    }
}

// ========== КОШИК ==========
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.init();
    }
    
    init() {
        this.updateCartCount();
        this.initCartButton();
    }
    
    addItem(game, price) {
        this.items.push({ game, price, id: Date.now() });
        this.save();
        this.showNotification(`+ ${game} додано до кошика`);
    }
    
    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.save();
    }
    
    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.updateCartCount();
    }
    
    updateCartCount() {
        const cartBtn = document.querySelector('.cart-btn');
        if (cartBtn) {
            const count = this.items.length;
            cartBtn.innerHTML = count ? `🛒 (${count})` : '🛒';
        }
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #2a7de1;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    initCartButton() {
        const cartBtn = document.querySelector('.cart-btn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => this.showCart());
        }
    }
    
    showCart() {
        const modal = document.createElement('div');
        modal.className = 'cart-modal';
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #1e1e1e;
            padding: 24px;
            border-radius: 12px;
            z-index: 1001;
            max-width: 400px;
            width: 90%;
            border: 1px solid #2a2a2a;
        `;
        
        const itemsList = this.items.length ? 
            this.items.map(item => `
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>${item.game}</span>
                    <span>${item.price}</span>
                    <button onclick="window.cart.removeItem(${item.id})" style="background: none; border: none; color: red; cursor: pointer;">✕</button>
                </div>
            `).join('') : 
            '<p>Кошик порожній</p>';
        
        modal.innerHTML = `
            <h3 style="margin-bottom: 20px;">Кошик</h3>
            ${itemsList}
            <button onclick="this.closest('.cart-modal').remove()" style="margin-top: 20px; background: #2a2a2a; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Закрити</button>
        `;
        
        document.body.appendChild(modal);
        
        // Затемнення фону
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.7);
            z-index: 1000;
        `;
        overlay.onclick = () => {
            modal.remove();
            overlay.remove();
        };
        document.body.appendChild(overlay);
    }
}

// ========== ПОШУК ==========
class Search {
    constructor() {
        this.init();
    }
    
    init() {
        const searchBtn = document.querySelector('.search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.openSearch());
        }
    }
    
    openSearch() {
        const modal = document.createElement('div');
        modal.className = 'search-modal';
        modal.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: #1e1e1e;
            padding: 24px;
            border-radius: 12px;
            z-index: 1001;
            width: 500px;
            max-width: 90%;
            border: 1px solid #2a2a2a;
        `;
        
        modal.innerHTML = `
            <input type="text" placeholder="Пошук ігор..." style="width: 100%; padding: 12px; background: #2a2a2a; border: 1px solid #3a3a3a; border-radius: 6px; color: white; margin-bottom: 20px;">
            <div class="search-results"></div>
            <button onclick="this.closest('.search-modal').remove()" style="background: #2a2a2a; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Закрити</button>
        `;
        
        document.body.appendChild(modal);
        
        const input = modal.querySelector('input');
        input.addEventListener('input', (e) => this.searchGames(e.target.value, modal));
        
        // Затемнення фону
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.7);
            z-index: 1000;
        `;
        overlay.onclick = () => {
            modal.remove();
            overlay.remove();
        };
        document.body.appendChild(overlay);
    }
    
    searchGames(query, modal) {
        const games = [
            "Crimson Desert", "Fortnite", "Grand Theft Auto V", 
            "Red Dead Redemption 2", "FIFA 23", "Star Wars: Battlefront II",
            "Cyberpunk 2077", "Marvel Rivals", "Elden Ring", "Valorant"
        ];
        
        const results = games.filter(game => 
            game.toLowerCase().includes(query.toLowerCase())
        );
        
        const resultsDiv = modal.querySelector('.search-results');
        resultsDiv.innerHTML = results.length ? 
            results.map(game => `
                <div onclick="window.gameInteract('${game}')" style="padding: 10px; background: #2a2a2a; margin: 5px 0; border-radius: 4px; cursor: pointer;">
                    ${game}
                </div>
            `).join('') :
            '<p style="color: #7a7a7a;">Нічого не знайдено</p>';
    }
}

// ========== ЛОГІН ==========
class Auth {
    constructor() {
        this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        this.init();
    }
    
    init() {
        this.updateUI();
        this.initLoginButton();
    }
    
    updateUI() {
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.textContent = this.isLoggedIn ? 'Профіль' : 'Увійти';
        }
    }
    
    initLoginButton() {
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                if (this.isLoggedIn) {
                    this.showProfile();
                } else {
                    this.showLogin();
                }
            });
        }
    }
    
    showLogin() {
        const modal = document.createElement('div');
        modal.className = 'login-modal';
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #1e1e1e;
            padding: 32px;
            border-radius: 12px;
            z-index: 1001;
            width: 400px;
            max-width: 90%;
            border: 1px solid #2a2a2a;
        `;
        
        modal.innerHTML = `
            <h3 style="margin-bottom: 20px;">Вхід в Epic Games</h3>
            <input type="email" placeholder="Email" style="width: 100%; padding: 12px; background: #2a2a2a; border: 1px solid #3a3a3a; border-radius: 6px; color: white; margin-bottom: 10px;">
            <input type="password" placeholder="Пароль" style="width: 100%; padding: 12px; background: #2a2a2a; border: 1px solid #3a3a3a; border-radius: 6px; color: white; margin-bottom: 20px;">
            <button onclick="window.auth.login()" style="width: 100%; background: #2a7de1; color: white; border: none; padding: 12px; border-radius: 6px; cursor: pointer;">Увійти</button>
            <button onclick="this.closest('.login-modal').remove()" style="margin-top: 10px; background: #2a2a2a; color: white; border: none; padding: 8px; border-radius: 4px; cursor: pointer;">Закрити</button>
        `;
        
        document.body.appendChild(modal);
        
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.7);
            z-index: 1000;
        `;
        overlay.onclick = () => {
            modal.remove();
            overlay.remove();
        };
        document.body.appendChild(overlay);
    }
    
    login() {
        this.isLoggedIn = true;
        localStorage.setItem('isLoggedIn', 'true');
        this.updateUI();
        
        const modal = document.querySelector('.login-modal');
        const overlay = document.querySelector('.modal-overlay');
        if (modal) modal.remove();
        if (overlay) overlay.remove();
        
        cart.showNotification('Успішний вхід!');
    }
    
    showProfile() {
        alert('Профіль користувача (демо-версія)');
    }
}

// ========== ОЦІНКИ ТА ВІДГУКИ ==========
class Ratings {
    constructor() {
        this.initGameCards();
    }
    
    initGameCards() {
        document.querySelectorAll('.game-card').forEach((card, index) => {
            card.addEventListener('click', () => {
                const gameName = card.querySelector('.game-name')?.textContent;
                if (gameName) {
                    this.showGameDetails(gameName);
                }
            });
        });
    }
    
    showGameDetails(gameName) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #1e1e1e;
            padding: 32px;
            border-radius: 12px;
            z-index: 1001;
            width: 500px;
            max-width: 90%;
            border: 1px solid #2a2a2a;
        `;
        
        modal.innerHTML = `
            <h2 style="margin-bottom: 20px;">${gameName}</h2>
            <div style="margin-bottom: 20px;">
                <div style="color: #ffd700; font-size: 1.5rem;">★★★★★</div>
                <p style="color: #b0b0b0;">4.8 (відгуків: 1243)</p>
            </div>
            <div style="margin-bottom: 20px;">
                <h4>Останній відгук:</h4>
                <p style="color: #b0b0b0;">"Неймовірна гра! Графіка на вищому рівні, сюжет захоплює з перших хвилин."</p>
            </div>
            <button onclick="this.closest('div').remove()" style="background: #2a7de1; color: white; border: none; padding: 12px 24px; border-radius: 6px; cursor: pointer;">Закрити</button>
        `;
        
        document.body.appendChild(modal);
        
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.7);
            z-index: 1000;
        `;
        overlay.onclick = () => {
            modal.remove();
            overlay.remove();
        };
        document.body.appendChild(overlay);
    }
}

// ========== ФІЛЬТРАЦІЯ ==========
class Filters {
    constructor() {
        this.initCategoryFilters();
    }
    
    initCategoryFilters() {
        document.querySelectorAll('.category').forEach(category => {
            category.addEventListener('click', () => {
                const filter = category.textContent;
                this.filterGames(filter);
                
                // Візуальний активний стан
                document.querySelectorAll('.category').forEach(c => 
                    c.style.background = '#1e1e1e'
                );
                category.style.background = '#2a7de1';
            });
        });
    }
    
    filterGames(filter) {
        const games = document.querySelectorAll('.game-card');
        
        games.forEach(game => {
            // Анімація появи
            game.style.opacity = '0.5';
            setTimeout(() => {
                game.style.opacity = '1';
            }, 200);
        });
        
        cart.showNotification(`Фільтр: ${filter}`);
    }
}

// ========== ЗНИЖКИ ТА АКЦІЇ ==========
class Promotions {
    constructor() {
        this.initPromoBanner();
    }
    
    initPromoBanner() {
        const banner = document.querySelector('.banner');
        if (banner) {
            banner.addEventListener('click', () => {
                cart.showNotification('Акція! Отримайте безкоштовні ігри');
            });
        }
    }
}

// ========== АНАЛІТИКА ==========
class Analytics {
    constructor() {
        this.trackPageView();
        this.trackClicks();
    }
    
    trackPageView() {
        console.log('Page view:', new Date().toLocaleString());
    }
    
    trackClicks() {
        document.addEventListener('click', (e) => {
            const target = e.target.textContent?.slice(0, 30);
            console.log('Click:', target || 'element');
        });
    }
}

// ========== ІНІЦІАЛІЗАЦІЯ ==========
window.gameInteract = (gameName) => {
    cart.showNotification(`Гра: ${gameName}`);
};

// Глобальні об'єкти
window.cart = new Cart();
window.auth = new Auth();

// Ініціалізація всіх модулів
document.addEventListener('DOMContentLoaded', () => {
    window.carousel = new Carousel();
    window.search = new Search();
    window.ratings = new Ratings();
    window.filters = new Filters();
    window.promotions = new Promotions();
    window.analytics = new Analytics();
    
    // Анімація появи карток
    const cards = document.querySelectorAll('.game-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
});