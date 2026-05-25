/* ================================================
   Gaming Zone - Main JavaScript
   Professional Gaming Website Scripts
   ================================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initLoader();
    initNavbar();
    initSearch();
    initCarousel();
    initGames();
    initCart();
    initWishlist();
    initModal();
    initForms();
    initScrollEffects();
    initParticles();
    initCounters();
    initMiniGames();
});

/* ================================================
   Game Data
   ================================================ */
const gamesData = [
    {
        id: 1,
        title: "Cyber Warriors 2024",
        description: "The ultimate battle royale experience with stunning graphics and intense gameplay.",
        price: 59.99,
        originalPrice: 79.99,
        rating: 4.8,
        category: "battle-royale",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
        badge: "sale"
    },
    {
        id: 2,
        title: "Speed Demons Racing",
        description: "Race through stunning environments in the most realistic racing simulator.",
        price: 49.99,
        originalPrice: null,
        rating: 4.6,
        category: "racing",
        image: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=400&h=300&fit=crop",
        badge: "new"
    },
    {
        id: 3,
        title: "Dark Souls Reborn",
        description: "Face your fears in this terrifying horror adventure that will haunt your dreams.",
        price: 44.99,
        originalPrice: 59.99,
        rating: 4.9,
        category: "horror",
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
        badge: "sale"
    },
    {
        id: 4,
        title: "FIFA Ultimate 2024",
        description: "The beautiful game reaches new heights with revolutionary gameplay mechanics.",
        price: 69.99,
        originalPrice: null,
        rating: 4.5,
        category: "sports",
        image: "https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=400&h=300&fit=crop",
        badge: null
    },
    {
        id: 5,
        title: "Assassin's Legacy",
        description: "Stealth, action, and adventure combine in this epic open-world masterpiece.",
        price: 54.99,
        originalPrice: null,
        rating: 4.7,
        category: "action",
        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=400&h=300&fit=crop",
        badge: "new"
    },
    {
        id: 6,
        title: "Nightmare Mansion",
        description: "Survive the night in a haunted mansion filled with unspeakable horrors.",
        price: 34.99,
        originalPrice: 44.99,
        rating: 4.4,
        category: "horror",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=300&fit=crop",
        badge: "sale"
    },
    {
        id: 7,
        title: "Warzone Legends",
        description: "Drop in, gear up, and fight for survival in this action-packed battle royale.",
        price: 0,
        originalPrice: null,
        rating: 4.6,
        category: "battle-royale",
        image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=400&h=300&fit=crop",
        badge: "free"
    },
    {
        id: 8,
        title: "NBA Champions 2024",
        description: "Experience the thrill of professional basketball with stunning realism.",
        price: 59.99,
        originalPrice: null,
        rating: 4.3,
        category: "sports",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop",
        badge: null
    },
    {
        id: 9,
        title: "Street Fighter Ultimate",
        description: "The legendary fighting franchise returns with all-new fighters and stages.",
        price: 39.99,
        originalPrice: null,
        rating: 4.8,
        category: "action",
        image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&h=300&fit=crop",
        badge: "new"
    },
    {
        id: 10,
        title: "Gran Turismo 8",
        description: "The real driving simulator returns with over 500 cars and 100 tracks.",
        price: 69.99,
        originalPrice: null,
        rating: 4.9,
        category: "racing",
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop",
        badge: null
    },
    {
        id: 11,
        title: "Zombie Apocalypse",
        description: "Survive waves of undead in this intense co-op shooter experience.",
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.5,
        category: "horror",
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=300&fit=crop",
        badge: "sale"
    },
    {
        id: 12,
        title: "Call of Heroes",
        description: "Answer the call in this epic military shooter with stunning visuals.",
        price: 59.99,
        originalPrice: null,
        rating: 4.7,
        category: "action",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=300&fit=crop",
        badge: null
    }
];

const featuredGames = gamesData.slice(0, 6);

// Cart and Wishlist state
let cart = [];
let wishlist = [];
let displayedGames = 8;

/* ================================================
   Loading Screen
   ================================================ */
function initLoader() {
    const loader = document.getElementById('loader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 2500);
    });
}

/* ================================================
   Navigation
   ================================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    // Close mobile menu on link click
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            
            // Update active state
            navLinks.forEach(function(l) {
                l.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(function(section) {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector('.nav-link[href="#' + sectionId + '"]');
            
            if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        });
    });
}

/* ================================================
   Search Functionality
   ================================================ */
function initSearch() {
    const searchContainer = document.querySelector('.search-container');
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', function() {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            searchInput.focus();
        }
    });
    
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.toLowerCase().trim();
            if (query) {
                filterGamesBySearch(query);
            } else {
                renderGames('all');
            }
        }
    });
    
    // Close search on click outside
    document.addEventListener('click', function(e) {
        if (!searchContainer.contains(e.target)) {
            searchContainer.classList.remove('active');
        }
    });
}

function filterGamesBySearch(query) {
    const filteredGames = gamesData.filter(function(game) {
        return game.title.toLowerCase().includes(query) || 
               game.description.toLowerCase().includes(query) ||
               game.category.toLowerCase().includes(query);
    });
    
    renderFilteredGames(filteredGames);
    showToast('Found ' + filteredGames.length + ' games');
}

/* ================================================
   Carousel
   ================================================ */
function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentIndex = 0;
    const slidesPerView = window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1;
    const totalSlides = Math.ceil(featuredGames.length / slidesPerView);
    
    // Render carousel slides
    featuredGames.forEach(function(game) {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.innerHTML = '\
            <img src="' + game.image + '" alt="' + game.title + '">\
            <div class="carousel-slide-content">\
                <h3>' + game.title + '</h3>\
                <p>' + game.description + '</p>\
                <div class="carousel-slide-footer">\
                    <span class="carousel-price">' + (game.price === 0 ? 'Free' : '$' + game.price.toFixed(2)) + '</span>\
                    <div class="carousel-rating">\
                        <i class="fas fa-star"></i>\
                        <span>' + game.rating + '</span>\
                    </div>\
                </div>\
            </div>\
        ';
        track.appendChild(slide);
    });
    
    // Render dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', function() {
            goToSlide(i);
        });
        dotsContainer.appendChild(dot);
    }
    
    function updateCarousel() {
        const slideWidth = track.querySelector('.carousel-slide').offsetWidth + 30;
        track.style.transform = 'translateX(-' + (currentIndex * slideWidth * slidesPerView) + 'px)';
        
        // Update dots
        document.querySelectorAll('.carousel-dot').forEach(function(dot, index) {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Auto play
    setInterval(nextSlide, 5000);
    
    // Handle resize
    window.addEventListener('resize', function() {
        currentIndex = 0;
        updateCarousel();
    });
}

/* ================================================
   Games Grid
   ================================================ */
function initGames() {
    renderGames('all');
    initFilters();
    initLoadMore();
}

function renderGames(category) {
    const gamesGrid = document.getElementById('gamesGrid');
    gamesGrid.innerHTML = '';
    
    let filteredGames = category === 'all' 
        ? gamesData 
        : gamesData.filter(function(game) { return game.category === category; });
    
    filteredGames.slice(0, displayedGames).forEach(function(game) {
        const card = createGameCard(game);
        gamesGrid.appendChild(card);
    });
    
    // Update load more button visibility
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (filteredGames.length <= displayedGames) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

function renderFilteredGames(games) {
    const gamesGrid = document.getElementById('gamesGrid');
    gamesGrid.innerHTML = '';
    
    games.forEach(function(game) {
        const card = createGameCard(game);
        gamesGrid.appendChild(card);
    });
    
    document.getElementById('loadMoreBtn').style.display = 'none';
}

function createGameCard(game) {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.dataset.category = game.category;
    
    const isInCart = cart.some(function(item) { return item.id === game.id; });
    const isInWishlist = wishlist.some(function(item) { return item.id === game.id; });
    
    let badgeHTML = '';
    if (game.badge) {
        const badgeClass = game.badge === 'new' ? 'new' : 'sale';
        const badgeText = game.badge === 'free' ? 'FREE' : game.badge.toUpperCase();
        badgeHTML = '<span class="game-badge ' + badgeClass + '">' + badgeText + '</span>';
    }
    
    let priceHTML = '';
    if (game.price === 0) {
        priceHTML = '<span class="current">Free to Play</span>';
    } else {
        priceHTML = '<span class="current">$' + game.price.toFixed(2) + '</span>';
        if (game.originalPrice) {
            priceHTML += '<span class="original">$' + game.originalPrice.toFixed(2) + '</span>';
        }
    }
    
    card.innerHTML = '\
        <div class="game-card-image">\
            <img src="' + game.image + '" alt="' + game.title + '">\
            ' + badgeHTML + '\
            <div class="game-card-overlay">\
                <div class="game-card-actions">\
                    <button class="action-btn add-to-cart" data-id="' + game.id + '" title="Add to Cart">\
                        <i class="fas fa-shopping-cart"></i>\
                    </button>\
                    <button class="action-btn wishlist-action ' + (isInWishlist ? 'active' : '') + '" data-id="' + game.id + '" title="Add to Wishlist">\
                        <i class="' + (isInWishlist ? 'fas' : 'far') + ' fa-heart"></i>\
                    </button>\
                    <button class="action-btn" title="Quick View">\
                        <i class="fas fa-eye"></i>\
                    </button>\
                </div>\
            </div>\
        </div>\
        <div class="game-card-content">\
            <h3>' + game.title + '</h3>\
            <p>' + game.description + '</p>\
            <div class="game-card-footer">\
                <div class="game-price">' + priceHTML + '</div>\
                <div class="game-rating">\
                    <i class="fas fa-star"></i>\
                    <span>' + game.rating + '</span>\
                </div>\
            </div>\
        </div>\
    ';
    
    // Add event listeners
    const addToCartBtn = card.querySelector('.add-to-cart');
    const wishlistBtn = card.querySelector('.wishlist-action');
    
    addToCartBtn.addEventListener('click', function() {
        addToCart(game);
    });
    
    wishlistBtn.addEventListener('click', function() {
        toggleWishlist(game, this);
    });
    
    return card;
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            
            const category = this.dataset.filter;
            displayedGames = 8;
            renderGames(category);
        });
    });
    
    // Category cards click
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(function(card) {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Scroll to games section
            document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
            
            // Update filter buttons
            setTimeout(function() {
                filterBtns.forEach(function(btn) {
                    btn.classList.remove('active');
                    if (btn.dataset.filter === category) {
                        btn.classList.add('active');
                    }
                });
                displayedGames = 8;
                renderGames(category);
            }, 500);
        });
    });
}

function initLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    loadMoreBtn.addEventListener('click', function() {
        displayedGames += 4;
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderGames(activeFilter);
    });
}

/* ================================================
   Cart Functionality
   ================================================ */
function initCart() {
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartClose = document.getElementById('cartClose');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    cartBtn.addEventListener('click', function() {
        cartSidebar.classList.add('active');
    });
    
    cartClose.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
    });
    
    checkoutBtn.addEventListener('click', function() {
        if (cart.length > 0) {
            showToast('Proceeding to checkout...');
            // Simulate checkout process
            setTimeout(function() {
                cart = [];
                updateCartUI();
                cartSidebar.classList.remove('active');
                showToast('Thank you for your purchase!');
            }, 1500);
        } else {
            showToast('Your cart is empty!');
        }
    });
    
    // Close cart on click outside
    document.addEventListener('click', function(e) {
        if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
            cartSidebar.classList.remove('active');
        }
    });
}

function addToCart(game) {
    const exists = cart.find(function(item) { return item.id === game.id; });
    
    if (!exists) {
        cart.push(game);
        updateCartUI();
        showToast(game.title + ' added to cart!');
    } else {
        showToast(game.title + ' is already in cart!');
    }
}

function removeFromCart(gameId) {
    cart = cart.filter(function(item) { return item.id !== gameId; });
    updateCartUI();
    showToast('Item removed from cart');
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '\
            <div class="cart-empty">\
                <i class="fas fa-shopping-cart"></i>\
                <p>Your cart is empty</p>\
            </div>\
        ';
        totalPrice.textContent = '$0.00';
    } else {
        cartItems.innerHTML = '';
        let total = 0;
        
        cart.forEach(function(item) {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = '\
                <img src="' + item.image + '" alt="' + item.title + '">\
                <div class="cart-item-info">\
                    <h4>' + item.title + '</h4>\
                    <p>' + (item.price === 0 ? 'Free' : '$' + item.price.toFixed(2)) + '</p>\
                </div>\
                <button class="cart-item-remove" data-id="' + item.id + '">\
                    <i class="fas fa-trash"></i>\
                </button>\
            ';
            
            cartItem.querySelector('.cart-item-remove').addEventListener('click', function() {
                removeFromCart(item.id);
            });
            
            cartItems.appendChild(cartItem);
            total += item.price;
        });
        
        totalPrice.textContent = '$' + total.toFixed(2);
    }
}

/* ================================================
   Wishlist Functionality
   ================================================ */
function initWishlist() {
    const wishlistBtn = document.getElementById('wishlistBtn');
    
    wishlistBtn.addEventListener('click', function() {
        if (wishlist.length > 0) {
            showToast('You have ' + wishlist.length + ' items in your wishlist');
        } else {
            showToast('Your wishlist is empty');
        }
    });
}

function toggleWishlist(game, button) {
    const exists = wishlist.find(function(item) { return item.id === game.id; });
    
    if (exists) {
        wishlist = wishlist.filter(function(item) { return item.id !== game.id; });
        button.classList.remove('active');
        button.querySelector('i').className = 'far fa-heart';
        showToast(game.title + ' removed from wishlist');
    } else {
        wishlist.push(game);
        button.classList.add('active');
        button.querySelector('i').className = 'fas fa-heart';
        showToast(game.title + ' added to wishlist!');
    }
    
    updateWishlistCount();
}

function updateWishlistCount() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
}

/* ================================================
   Modal (Login/Register)
   ================================================ */
function initModal() {
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = loginModal.querySelector('.modal-overlay');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginFormContainer = document.getElementById('loginFormContainer');
    const registerFormContainer = document.getElementById('registerFormContainer');
    const showRegisterBtn = document.getElementById('showRegister');
    const showLoginBtn = document.getElementById('showLogin');
    
    // Open modal
    loginBtn.addEventListener('click', function() {
        loginModal.classList.add('active');
    });
    
    // Close modal
    modalClose.addEventListener('click', function() {
        loginModal.classList.remove('active');
    });
    
    modalOverlay.addEventListener('click', function() {
        loginModal.classList.remove('active');
    });
    
    // Switch to register form
    showRegisterBtn.addEventListener('click', function(e) {
        e.preventDefault();
        loginFormContainer.classList.add('hidden');
        registerFormContainer.classList.remove('hidden');
    });
    
    // Switch to login form
    showLoginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        registerFormContainer.classList.add('hidden');
        loginFormContainer.classList.remove('hidden');
    });
    
    // Login form submit
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        showToast('Welcome back! Logged in as ' + email);
        loginModal.classList.remove('active');
        loginForm.reset();
        
        // Update UI to show logged in state
        updateLoginState(email);
    });
    
    // Register form submit
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        
        if (password !== confirmPassword) {
            showToast('Passwords do not match!');
            return;
        }
        
        const username = document.getElementById('registerUsername').value;
        showToast('Account created! Welcome, ' + username + '!');
        loginModal.classList.remove('active');
        registerForm.reset();
        
        // Switch back to login view for next time
        registerFormContainer.classList.add('hidden');
        loginFormContainer.classList.remove('hidden');
        
        // Update UI to show logged in state
        updateLoginState(username);
    });
    
    // Password toggle visibility
    document.querySelectorAll('.password-toggle').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const targetId = this.dataset.target;
            const input = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });
    
    // Password strength checker
    const registerPassword = document.getElementById('registerPassword');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    registerPassword.addEventListener('input', function() {
        const password = this.value;
        const strength = checkPasswordStrength(password);
        
        strengthFill.className = 'strength-fill ' + strength.level;
        strengthText.className = 'strength-text ' + strength.level;
        strengthText.textContent = strength.text;
    });
    
    // Password match checker
    const confirmPassword = document.getElementById('registerConfirmPassword');
    const matchHint = document.getElementById('passwordMatchHint');
    
    confirmPassword.addEventListener('input', function() {
        const password = registerPassword.value;
        const confirm = this.value;
        
        if (confirm === '') {
            matchHint.textContent = '';
            matchHint.className = 'password-match-hint';
        } else if (password === confirm) {
            matchHint.textContent = 'Passwords match!';
            matchHint.className = 'password-match-hint match';
        } else {
            matchHint.textContent = 'Passwords do not match';
            matchHint.className = 'password-match-hint no-match';
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            loginModal.classList.remove('active');
        }
    });
}

function checkPasswordStrength(password) {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    
    if (score <= 2) {
        return { level: 'weak', text: 'Weak password' };
    } else if (score <= 3) {
        return { level: 'medium', text: 'Medium strength' };
    } else {
        return { level: 'strong', text: 'Strong password' };
    }
}

function updateLoginState(username) {
    const loginBtn = document.getElementById('loginBtn');
    loginBtn.innerHTML = '<i class="fas fa-user"></i><span>' + username + '</span>';
}

/* ================================================
   Forms
   ================================================ */
function initForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Message sent successfully! We\'ll get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Thank you for subscribing!');
            newsletterForm.reset();
        });
    }
}

/* ================================================
   Scroll Effects
   ================================================ */
function initScrollEffects() {
    const backToTop = document.getElementById('backToTop');
    
    // Back to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.section-header, .game-card, .category-card, .news-card');
    
    const revealOnScroll = function() {
        revealElements.forEach(function(element) {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial styles for animation
    revealElements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

/* ================================================
   Particles Effect
   ================================================ */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        
        // Random colors
        const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#10b981'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

/* ================================================
   Animated Counters
   ================================================ */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let started = false;
    
    function startCounting() {
        counters.forEach(function(counter) {
            const target = parseInt(counter.dataset.target);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateCounter = function() {
                current += step;
                if (current < target) {
                    counter.textContent = formatNumber(Math.floor(current));
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = formatNumber(target);
                }
            };
            
            updateCounter();
        });
    }
    
    function formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M+';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K+';
        }
        return num + '+';
    }
    
    // Start counters when hero section is visible
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !started) {
                started = true;
                setTimeout(startCounting, 500);
            }
        });
    }, { threshold: 0.5 });
    
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        observer.observe(heroSection);
    }
}

/* ================================================
   Toast Notifications
   ================================================ */
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(function() {
        toast.classList.remove('active');
    }, 3000);
}

/* ================================================
   Utility Functions
   ================================================ */
function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(function() {
            func.apply(context, args);
        }, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Reinitialize components if needed
}, 250));

/* ================================================
   Mini Games - Tic Tac Toe, Memory, Snake
   ================================================ */
function initMiniGames() {
    initTicTacToe();
    initMemoryGame();
    initSnakeGame();
}

/* Tic Tac Toe Game */
function initTicTacToe() {
    const board = document.getElementById('tttBoard');
    if (!board) return;
    
    const cells = board.querySelectorAll('.ttt-cell');
    const status = document.getElementById('tttStatus');
    const resetBtn = document.getElementById('tttReset');
    
    let currentPlayer = 'X';
    let gameBoard = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;
    
    const winningCombos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6] // Diagonals
    ];
    
    cells.forEach(function(cell, index) {
        cell.addEventListener('click', function() {
            if (gameBoard[index] !== '' || !gameActive) return;
            
            gameBoard[index] = currentPlayer;
            cell.textContent = currentPlayer;
            cell.classList.add(currentPlayer.toLowerCase(), 'taken');
            
            if (checkWin()) {
                status.textContent = currentPlayer + ' Wins!';
                status.classList.add('winner-text');
                gameActive = false;
                highlightWinningCells();
                showToast(currentPlayer + ' wins the game!');
            } else if (gameBoard.every(function(cell) { return cell !== ''; })) {
                status.textContent = "It's a Draw!";
                gameActive = false;
                showToast("It's a draw!");
            } else {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                status.textContent = currentPlayer + "'s turn";
            }
        });
    });
    
    function checkWin() {
        return winningCombos.some(function(combo) {
            return combo.every(function(index) {
                return gameBoard[index] === currentPlayer;
            });
        });
    }
    
    function highlightWinningCells() {
        winningCombos.forEach(function(combo) {
            if (combo.every(function(index) { return gameBoard[index] === currentPlayer; })) {
                combo.forEach(function(index) {
                    cells[index].classList.add('winner');
                });
            }
        });
    }
    
    resetBtn.addEventListener('click', function() {
        gameBoard = ['', '', '', '', '', '', '', '', ''];
        currentPlayer = 'X';
        gameActive = true;
        status.textContent = "X's turn";
        status.classList.remove('winner-text');
        cells.forEach(function(cell) {
            cell.textContent = '';
            cell.className = 'ttt-cell';
        });
    });
}

/* Memory Game */
function initMemoryGame() {
    const board = document.getElementById('memoryBoard');
    if (!board) return;
    
    const movesDisplay = document.getElementById('memoryMoves');
    const pairsDisplay = document.getElementById('memoryPairs');
    const resetBtn = document.getElementById('memoryReset');
    
    const emojis = ['🎮', '🎯', '🎪', '🎨', '🎭', '🎰', '🎲', '🎸'];
    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let canFlip = true;
    
    function createBoard() {
        board.innerHTML = '';
        const shuffledEmojis = [...emojis, ...emojis].sort(function() { return Math.random() - 0.5; });
        cards = [];
        flippedCards = [];
        matchedPairs = 0;
        moves = 0;
        canFlip = true;
        
        movesDisplay.textContent = '0';
        pairsDisplay.textContent = '0';
        
        shuffledEmojis.forEach(function(emoji, index) {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.emoji = emoji;
            card.dataset.index = index;
            card.innerHTML = '\
                <div class="memory-card-front">\
                    <i class="fas fa-question"></i>\
                </div>\
                <div class="memory-card-back">' + emoji + '</div>\
            ';
            
            card.addEventListener('click', function() {
                flipCard(card);
            });
            
            board.appendChild(card);
            cards.push(card);
        });
    }
    
    function flipCard(card) {
        if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) return;
        
        card.classList.add('flipped');
        flippedCards.push(card);
        
        if (flippedCards.length === 2) {
            canFlip = false;
            moves++;
            movesDisplay.textContent = moves;
            
            const card1 = flippedCards[0];
            const card2 = flippedCards[1];
            
            if (card1.dataset.emoji === card2.dataset.emoji) {
                card1.classList.add('matched');
                card2.classList.add('matched');
                matchedPairs++;
                pairsDisplay.textContent = matchedPairs;
                flippedCards = [];
                canFlip = true;
                
                if (matchedPairs === emojis.length) {
                    setTimeout(function() {
                        showToast('Congratulations! You won in ' + moves + ' moves!');
                    }, 500);
                }
            } else {
                setTimeout(function() {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    flippedCards = [];
                    canFlip = true;
                }, 1000);
            }
        }
    }
    
    resetBtn.addEventListener('click', createBoard);
    createBoard();
}

/* Snake Game */
function initSnakeGame() {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('snakeStart');
    const scoreDisplay = document.getElementById('snakeScore');
    const highScoreDisplay = document.getElementById('snakeHighScore');
    
    const gridSize = 20;
    const tileCount = canvas.width / gridSize;
    
    let snake = [];
    let food = {};
    let direction = { x: 0, y: 0 };
    let nextDirection = { x: 0, y: 0 };
    let score = 0;
    let highScore = localStorage.getItem('snakeHighScore') || 0;
    let gameLoop = null;
    let gameRunning = false;
    
    highScoreDisplay.textContent = highScore;
    
    function initGame() {
        snake = [
            { x: Math.floor(tileCount / 2), y: Math.floor(tileCount / 2) }
        ];
        direction = { x: 0, y: 0 };
        nextDirection = { x: 0, y: 0 };
        score = 0;
        scoreDisplay.textContent = '0';
        placeFood();
    }
    
    function placeFood() {
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
        
        // Make sure food doesn't spawn on snake
        snake.forEach(function(segment) {
            if (segment.x === food.x && segment.y === food.y) {
                placeFood();
            }
        });
    }
    
    function draw() {
        // Clear canvas
        ctx.fillStyle = '#0a0a0f';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw grid lines
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.1)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= tileCount; i++) {
            ctx.beginPath();
            ctx.moveTo(i * gridSize, 0);
            ctx.lineTo(i * gridSize, canvas.height);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i * gridSize);
            ctx.lineTo(canvas.width, i * gridSize);
            ctx.stroke();
        }
        
        // Draw food
        ctx.fillStyle = '#ef4444';
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(
            food.x * gridSize + gridSize / 2,
            food.y * gridSize + gridSize / 2,
            gridSize / 2 - 2,
            0,
            Math.PI * 2
        );
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Draw snake
        snake.forEach(function(segment, index) {
            if (index === 0) {
                // Head
                ctx.fillStyle = '#8b5cf6';
                ctx.shadowColor = '#8b5cf6';
                ctx.shadowBlur = 10;
            } else {
                // Body
                const gradient = ctx.createLinearGradient(
                    segment.x * gridSize, segment.y * gridSize,
                    segment.x * gridSize + gridSize, segment.y * gridSize + gridSize
                );
                gradient.addColorStop(0, '#8b5cf6');
                gradient.addColorStop(1, '#06b6d4');
                ctx.fillStyle = gradient;
                ctx.shadowBlur = 5;
            }
            
            ctx.fillRect(
                segment.x * gridSize + 1,
                segment.y * gridSize + 1,
                gridSize - 2,
                gridSize - 2
            );
            ctx.shadowBlur = 0;
        });
    }
    
    function update() {
        direction = { ...nextDirection };
        
        if (direction.x === 0 && direction.y === 0) {
            draw();
            return;
        }
        
        const head = {
            x: snake[0].x + direction.x,
            y: snake[0].y + direction.y
        };
        
        // Check wall collision
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
            gameOver();
            return;
        }
        
        // Check self collision
        for (let i = 0; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                gameOver();
                return;
            }
        }
        
        snake.unshift(head);
        
        // Check food collision
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            scoreDisplay.textContent = score;
            placeFood();
        } else {
            snake.pop();
        }
        
        draw();
    }
    
    function gameOver() {
        gameRunning = false;
        clearInterval(gameLoop);
        
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('snakeHighScore', highScore);
            highScoreDisplay.textContent = highScore;
            showToast('New High Score: ' + score + '!');
        } else {
            showToast('Game Over! Score: ' + score);
        }
        
        startBtn.innerHTML = '<i class="fas fa-redo"></i> Play Again';
    }
    
    function startGame() {
        if (gameRunning) return;
        
        initGame();
        gameRunning = true;
        startBtn.innerHTML = '<i class="fas fa-pause"></i> Playing...';
        
        // Start with right direction
        nextDirection = { x: 1, y: 0 };
        
        gameLoop = setInterval(update, 100);
    }
    
    startBtn.addEventListener('click', startGame);
    
    // Keyboard controls
    document.addEventListener('keydown', function(e) {
        if (!gameRunning) return;
        
        switch(e.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                if (direction.y !== 1) {
                    nextDirection = { x: 0, y: -1 };
                }
                e.preventDefault();
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                if (direction.y !== -1) {
                    nextDirection = { x: 0, y: 1 };
                }
                e.preventDefault();
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                if (direction.x !== 1) {
                    nextDirection = { x: -1, y: 0 };
                }
                e.preventDefault();
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                if (direction.x !== -1) {
                    nextDirection = { x: 1, y: 0 };
                }
                e.preventDefault();
                break;
        }
    });
    
    // Mobile controls
    document.querySelectorAll('.snake-control-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            if (!gameRunning) {
                startGame();
                return;
            }
            
            const dir = this.dataset.dir;
            switch(dir) {
                case 'up':
                    if (direction.y !== 1) nextDirection = { x: 0, y: -1 };
                    break;
                case 'down':
                    if (direction.y !== -1) nextDirection = { x: 0, y: 1 };
                    break;
                case 'left':
                    if (direction.x !== 1) nextDirection = { x: -1, y: 0 };
                    break;
                case 'right':
                    if (direction.x !== -1) nextDirection = { x: 1, y: 0 };
                    break;
            }
        });
    });
    
    // Initial draw
    initGame();
    draw();
}
