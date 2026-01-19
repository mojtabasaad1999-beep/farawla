// Menu Data
const menuData = [
    {
        id: 'classic-juices',
        name: 'Classic Juices',
        emoji: '🍹',
        items: [
            { id: 'orange-juice', name: 'Orange Juice', emoji: '🍊', basePrice: 4.50, description: 'Freshly squeezed oranges' },
            { id: 'apple-juice', name: 'Apple Juice', emoji: '🍎', basePrice: 4.00, description: 'Crisp and refreshing' },
            { id: 'mango-juice', name: 'Mango Juice', emoji: '🥭', basePrice: 5.00, description: 'Sweet tropical mango' },
            { id: 'pineapple-juice', name: 'Pineapple Juice', emoji: '🍍', basePrice: 4.50, description: 'Tangy island favorite' },
            { id: 'carrot-juice', name: 'Carrot Juice', emoji: '🥕', basePrice: 4.00, description: 'Healthy and vibrant' },
            { id: 'pomegranate-juice', name: 'Pomegranate Juice', emoji: '🫐', basePrice: 5.50, description: 'Rich in antioxidants' },
            { id: 'watermelon-juice', name: 'Watermelon Juice', emoji: '🍉', basePrice: 4.50, description: 'Summer refreshment' },
        ],
    },
    {
        id: 'special-mixes',
        name: 'Special Mixes',
        emoji: '🌟',
        items: [
            { id: 'lemon-mint', name: 'Lemon & Mint', emoji: '🍋', basePrice: 5.00, description: 'Zesty and cool' },
            { id: 'banana-milk', name: 'Banana & Milk', emoji: '🍌', basePrice: 5.50, description: 'Creamy smoothie blend' },
            { id: 'strawberry-banana', name: 'Strawberry & Banana', emoji: '🍓', basePrice: 6.00, description: 'Classic combo' },
            { id: 'tropical-mix', name: 'Tropical Mix', emoji: '🌴', basePrice: 6.50, description: 'Island paradise blend' },
            { id: 'avocado-delight', name: 'Avocado Delight', emoji: '🥑', basePrice: 7.00, description: 'Creamy green goodness' },
        ],
    },
    {
        id: 'exotic-blends',
        name: 'Exotic Blends',
        emoji: '🌴',
        items: [
            { id: 'acai-power', name: 'Acai Power Mix', emoji: '🫐', basePrice: 7.50, description: 'Superfood energy boost' },
            { id: 'coconut-paradise', name: 'Coconut Paradise', emoji: '🥥', basePrice: 6.50, description: 'Tropical coconut bliss' },
            { id: 'kiwi-apple', name: 'Kiwi & Apple Refresh', emoji: '🥝', basePrice: 6.00, description: 'Tangy and sweet' },
            { id: 'citrus-booster', name: 'Citrus Booster', emoji: '🍋', basePrice: 6.00, description: 'Vitamin C explosion' },
        ],
    },
    {
        id: 'crepes',
        name: 'Delicious Crepes',
        emoji: '🍫',
        items: [
            { id: 'nutella-crepe', name: 'Nutella Crepe', emoji: '🍫', basePrice: 7.00, description: 'Classic hazelnut spread' },
            { id: 'lotus-crepe', name: 'Lotus Crepe', emoji: '🍪', basePrice: 7.50, description: 'Caramelized biscuit magic' },
            { id: 'pistachio-crepe', name: 'Pistachio Crepe', emoji: '💚', basePrice: 8.00, description: 'Rich pistachio cream' },
            { id: 'kinder-bueno-crepe', name: 'Kinder Bueno Crepe', emoji: '🤎', basePrice: 8.00, description: 'Chocolate hazelnut layers' },
            { id: 'galaxy-crepe', name: 'Galaxy Crepe', emoji: '🌌', basePrice: 7.50, description: 'Smooth chocolate dream' },
        ],
    },
];

// Cart State 
let cart = [];
let isCartOpen = false;

// Utility Functions 
function getSizePrice(basePrice, size) {
    switch (size) {
        case 'small': return basePrice;
        case 'medium': return basePrice + 1;
        case 'large': return basePrice + 2;
        default: return basePrice;
    }
}

function getSizeLabel(size) {
    const labels = { small: 'Small', medium: 'Medium', large: 'Large' };
    return labels[size] || size;
}

function getTotalItems() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getTotalPrice() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// Cart Functions 
function addToCart(item, size) {
    const price = getSizePrice(item.basePrice, size);
    const existingIndex = cart.findIndex(
        cartItem => cartItem.id === item.id && cartItem.size === size
    );

    if (existingIndex >= 0) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            size: size,
            price: price,
            quantity: 1,
            emoji: item.emoji
        });
    }

    updateCartUI();
    showAddedFeedback(item.id, size);
}

function removeFromCart(id, size) {
    cart = cart.filter(item => !(item.id === id && item.size === size));
    updateCartUI();
}

function updateQuantity(id, size, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(id, size);
        return;
    }

    const item = cart.find(item => item.id === id && item.size === size);
    if (item) {
        item.quantity = newQuantity;
        updateCartUI();
    }
}

function clearCart() {
    cart = [];
    updateCartUI();
}

function showAddedFeedback(itemId, size) {
    const button = document.querySelector(`[data-item-id="${itemId}"][data-size="${size}"]`);
    if (button) {
        button.classList.add('added');
        button.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5"/>
            </svg>
            Added
        `;
        setTimeout(() => {
            button.classList.remove('added');
            button.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12h14"/><path d="M12 5v14"/>
                </svg>
                Add
            `;
        }, 1500);
    }
}

// UI Update Functions
function updateCartUI() {
    // Update cart count
    const cartCount = document.getElementById('cartCount');
    const totalItems = getTotalItems();
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update cart item count in sidebar
    document.getElementById('cartItemCount').textContent = totalItems;

    // Update cart items
    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
                    </svg>
                </div>
                <h3>Your cart is empty</h3>
                <p>Add some delicious items to get started!</p>
            </div>
        `;
        cartFooter.classList.add('hidden');
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-emoji">${item.emoji}</div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="size">${getSizeLabel(item.size)}</p>
                    <p class="price">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="remove-btn" onclick="removeFromCart('${item.id}', '${item.size}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                        </svg>
                    </button>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', ${item.quantity - 1})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M5 12h14"/>
                            </svg>
                        </button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', ${item.quantity + 1})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M5 12h14"/><path d="M12 5v14"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        document.getElementById('cartTotalPrice').textContent = `$${getTotalPrice().toFixed(2)}`;
        cartFooter.classList.remove('hidden');
    }
}

function openCart() {
    isCartOpen = true;
    document.getElementById('cartBackdrop').classList.remove('hidden');
    document.getElementById('cartSidebar').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    isCartOpen = false;
    document.getElementById('cartBackdrop').classList.add('hidden');
    document.getElementById('cartSidebar').classList.add('hidden');
    document.body.style.overflow = '';
}

// Render Menu 
function renderMenu() {
    const container = document.getElementById('menuCategories');
    
    container.innerHTML = menuData.map((category, categoryIndex) => `
        <div class="menu-category" style="animation-delay: ${categoryIndex * 0.1}s">
            <div class="category-header">
                <div class="category-emoji">${category.emoji}</div>
                <div class="category-info">
                    <h3>${category.name}</h3>
                    <p>${category.items.length} items</p>
                </div>
            </div>
            <div class="menu-items-grid">
                ${category.items.map((item, itemIndex) => `
                    <div class="menu-item" style="animation-delay: ${(categoryIndex * 0.1) + (itemIndex * 0.05)}s" id="menu-item-${item.id}">
                        <div class="item-header">
                            <div class="item-emoji">${item.emoji}</div>
                            <div class="item-info">
                                <h4>${item.name}</h4>
                                <p>${item.description}</p>
                            </div>
                        </div>
                        <div class="size-selector">
                            <span class="size-label">Size:</span>
                            <button class="size-btn active" data-item="${item.id}" data-size="small" onclick="selectSize('${item.id}', 'small', ${item.basePrice})">S</button>
                            <button class="size-btn" data-item="${item.id}" data-size="medium" onclick="selectSize('${item.id}', 'medium', ${item.basePrice})">M</button>
                            <button class="size-btn" data-item="${item.id}" data-size="large" onclick="selectSize('${item.id}', 'large', ${item.basePrice})">L</button>
                        </div>
                        <div class="item-footer">
                            <span class="item-price" id="price-${item.id}">$${item.basePrice.toFixed(2)}</span>
                            <button class="add-btn" data-item-id="${item.id}" data-size="small" onclick="handleAddToCart('${item.id}')">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M5 12h14"/><path d="M12 5v14"/>
                                </svg>
                                Add
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Store selected sizes for each item
const selectedSizes = {};

function selectSize(itemId, size, basePrice) {
    selectedSizes[itemId] = size;
    
    // Update button states
    const buttons = document.querySelectorAll(`[data-item="${itemId}"]`);
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.size === size) {
            btn.classList.add('active');
        }
    });

    // Update price
    const priceElement = document.getElementById(`price-${itemId}`);
    const newPrice = getSizePrice(basePrice, size);
    priceElement.textContent = `$${newPrice.toFixed(2)}`;

    // Update add button's data-size attribute
    const addBtn = document.querySelector(`[data-item-id="${itemId}"]`);
    if (addBtn) {
        addBtn.dataset.size = size;
    }
}

function handleAddToCart(itemId) {
    // Find the item in menu data
    let menuItem = null;
    for (const category of menuData) {
        menuItem = category.items.find(item => item.id === itemId);
        if (menuItem) break;
    }

    if (menuItem) {
        const size = selectedSizes[itemId] || 'small';
        addToCart(menuItem, size);
    }
}

// Mobile Menu Toggle 
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');

    if (mobileNav.classList.contains('hidden')) {
        mobileNav.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
    } else {
        mobileNav.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
}

// Smooth Scrolling 
function scrollToSection(sectionId) {
    const element = document.querySelector(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Close mobile menu if open
    const mobileNav = document.getElementById('mobileNav');
    if (!mobileNav.classList.contains('hidden')) {
        toggleMobileMenu();
    }
}

// Initialize 
document.addEventListener('DOMContentLoaded', function() {
    // Render menu
    renderMenu();

    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Mobile menu toggle
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);

    // Cart button
    document.getElementById('cartBtn').addEventListener('click', openCart);

    // Close cart
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartBackdrop').addEventListener('click', closeCart);

    // Clear cart button
    document.getElementById('clearCartBtn').addEventListener('click', clearCart);

    // Navigation links - smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToSection(this.getAttribute('href'));
        });
    });

    // Initialize cart UI
    updateCartUI();

    // Initialize all items with default size
    menuData.forEach(category => {
        category.items.forEach(item => {
            selectedSizes[item.id] = 'small';
        });
    });
});

// Close cart with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isCartOpen) {
        closeCart();
    }
});
