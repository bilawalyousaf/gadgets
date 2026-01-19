// Products Data
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "phones",
        price: 1199,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
        rating: 5,
        badge: "New"
    },
    {
        id: 2,
        name: "AirPods Pro 2",
        category: "headphones",
        price: 249,
        image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400",
        rating: 5,
        badge: "Sale"
    },
    {
        id: 3,
        name: "Apple Watch Ultra",
        category: "watches",
        price: 799,
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400",
        rating: 5,
        badge: "Hot"
    },
    {
        id: 4,
        name: "Samsung Galaxy S24",
        category: "phones",
        price: 999,
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
        rating: 4,
        badge: "New"
    },
    {
        id: 5,
        name: "Sony WH-1000XM5",
        category: "headphones",
        price: 399,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
        rating: 5,
        badge: null
    },
    {
        id: 6,
        name: "Fast Wireless Charger",
        category: "chargers",
        price: 49,
        image: "https://images.unsplash.com/photo-1591290619762-0c3e1e2fa16b?w=400",
        rating: 4,
        badge: "Sale"
    },
    {
        id: 7,
        name: "Phone Case Pro",
        category: "accessories",
        price: 29,
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400",
        rating: 4,
        badge: null
    },
    {
        id: 8,
        name: "Portable Power Bank",
        category: "chargers",
        price: 59,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400",
        rating: 5,
        badge: "Hot"
    },
    {
        id: 9,
        name: "Gaming Earbuds",
        category: "headphones",
        price: 149,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
        rating: 4,
        badge: null
    },
    {
        id: 10,
        name: "Smart Fitness Watch",
        category: "watches",
        price: 199,
        image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400",
        rating: 4,
        badge: "Sale"
    },
    {
        id: 11,
        name: "USB-C Fast Charger",
        category: "chargers",
        price: 39,
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400",
        rating: 5,
        badge: null
    },
    {
        id: 12,
        name: "Bluetooth Speaker",
        category: "accessories",
        price: 89,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
        rating: 4,
        badge: "New"
    }
];

// Cart Array
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const totalPrice = document.getElementById('totalPrice');

// Load Products
function loadProducts(category = 'all') {
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    filteredProducts.forEach(product => {
        const productCard = `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        ${'<i class="fas fa-star"></i>'.repeat(product.rating)}
                        ${'<i class="far fa-star"></i>'.repeat(5 - product.rating)}
                    </div>
                    <div class="product-footer">
                        <span class="product-price">$${product.price}</span>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add
                        </button>
                    </div>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productCard;
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification('Added to cart!');
}

// Update Cart
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-price">$${item.price}</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Update total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `$${total.toFixed(2)}`;
}

// Increase Quantity
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCart();
    }
}

// Decrease Quantity
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCart();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Removed from cart');
}

// Show/Hide Cart
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
});

cartOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
});

// Category Filter
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.dataset.category;
        loadProducts(category);
        
        // Active state
        document.querySelectorAll('.category-card').forEach(c => c.style.background = '');
        this.style.background = 'var(--primary)';
        this.style.color = 'white';
    });
});

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize
loadProducts();