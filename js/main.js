// CustomWave Tees LLC - Main JavaScript

// Product data
const products = [
    {
        id: 1,
        name: "Minimalist Wave Design",
        price: 29.99,
        originalPrice: 39.99,
        description: "Clean and simple wave design perfect for everyday wear",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Minimalist",
        badge: "Sale",
        variants: {
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: ["Black", "White", "Gray", "Navy"]
        }
    },
    {
        id: 2,
        name: "Aesthetic Mountain",
        price: 32.99,
        originalPrice: 42.99,
        description: "Beautiful mountain landscape with aesthetic appeal",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Aesthetic",
        badge: "New",
        variants: {
            sizes: ["S", "M", "L", "XL"],
            colors: ["White", "Gray", "Blue", "Green"]
        }
    },
    {
        id: 3,
        name: "Geometric Patterns",
        price: 27.99,
        originalPrice: 34.99,
        description: "Modern geometric patterns for the contemporary individual",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Modern",
        badge: "Popular",
        variants: {
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: ["Black", "White", "Red", "Blue"]
        }
    },
    {
        id: 4,
        name: "Abstract Art",
        price: 35.99,
        originalPrice: 45.99,
        description: "Unique abstract art designs that stand out",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Artistic",
        badge: "Limited",
        variants: {
            sizes: ["M", "L", "XL"],
            colors: ["Black", "White", "Purple", "Orange"]
        }
    },
    {
        id: 5,
        name: "Nature Inspired",
        price: 31.99,
        originalPrice: 41.99,
        description: "Nature-inspired designs with minimalist approach",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Nature",
        badge: "Eco",
        variants: {
            sizes: ["S", "M", "L", "XL"],
            colors: ["Green", "Brown", "Beige", "White"]
        }
    },
    {
        id: 6,
        name: "Urban Style",
        price: 33.99,
        originalPrice: 43.99,
        description: "Urban-inspired minimalist designs",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        category: "Urban",
        badge: "Trending",
        variants: {
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: ["Black", "Gray", "White", "Red"]
        }
    }
];

// Shopping cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    loadFeaturedProducts();
    initializeEventListeners();
});

// Load featured products on home page
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;

    const featuredProducts = products.slice(0, 3);
    
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        featuredContainer.innerHTML += productCard;
    });
}

// Create product card HTML
function createProductCard(product) {
    const imagePath = `Products/${product.id}/${product.images[0]}`;
    
    return `
        <div class="col-lg-4 col-md-6">
            <div class="product-card">
                <div class="product-image">
                    <img src="${imagePath}" alt="${product.name}" onerror="this.src='https://picsum.photos/seed/${product.id}/400/300'">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="text-muted small">${product.description}</p>
                    <div class="product-price">
                        <span class="price-current">$${product.price}</span>
                        <span class="price-original">$${product.originalPrice}</span>
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary btn-sm flex-fill" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart me-1"></i>Add to Cart
                        </button>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm">
                            <i class="fas fa-eye"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Add product to cart
function addToCart(productId, quantity = 1, selectedSize = 'M', selectedColor = 'Black') {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => 
        item.id === productId && 
        item.size === selectedSize && 
        item.color === selectedColor
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity,
            size: selectedSize,
            color: selectedColor,
            cartId: Date.now()
        });
    }

    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart!`, 'success');
}

// Remove from cart
function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    saveCart();
    updateCartCount();
    renderCart();
    showToast('Item removed from cart', 'success');
}

// Update cart item quantity
function updateQuantity(cartId, newQuantity) {
    const item = cart.find(item => item.cartId === cartId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(cartId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            renderCart();
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// Render cart page
function renderCart() {
    const cartContainer = document.getElementById('cart-container');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-4x text-muted mb-3"></i>
                <h3>Your cart is empty</h3>
                <p class="text-muted">Add some products to get started!</p>
                <a href="products.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        if (cartSummary) cartSummary.innerHTML = '';
        return;
    }

    let cartHTML = '';
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        const imagePath = `Products/${item.id}/${item.images[0]}`;

        cartHTML += `
            <div class="cart-item">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${imagePath}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://picsum.photos/seed/${item.id}/100/100'">
                    </div>
                    <div class="col-md-4">
                        <h5>${item.name}</h5>
                        <p class="text-muted small mb-1">Size: ${item.size} | Color: ${item.color}</p>
                        <p class="mb-0">$${item.price}</p>
                    </div>
                    <div class="col-md-3">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.cartId}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.cartId}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="col-md-2 text-end">
                        <h5>$${subtotal.toFixed(2)}</h5>
                    </div>
                    <div class="col-md-1 text-end">
                        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.cartId})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    cartContainer.innerHTML = cartHTML;

    if (cartSummary) {
        cartSummary.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">Order Summary</h5>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Subtotal:</span>
                        <span>$${total.toFixed(2)}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Shipping:</span>
                        <span>Free</span>
                    </div>
                    <div class="d-flex justify-content-between mb-3">
                        <span>Tax:</span>
                        <span>$${(total * 0.08).toFixed(2)}</span>
                    </div>
                    <hr>
                    <div class="d-flex justify-content-between mb-3">
                        <h5>Total:</h5>
                        <h5>$${(total * 1.08).toFixed(2)}</h5>
                    </div>
                    <button class="btn btn-primary w-100" onclick="checkout()">
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        `;
    }
}

// Load products on products page
function loadAllProducts() {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;

    products.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.innerHTML += productCard;
    });
}

// Load product detail page
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) return;

    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Update page title
    document.title = `${product.name} - CustomWave Tees LLC`;

    // Load product details
    const productDetail = document.getElementById('product-detail');
    if (productDetail) {
        productDetail.innerHTML = createProductDetailHTML(product);
    }

    // Initialize gallery
    initializeGallery(product);
}

// Create product detail HTML
function createProductDetailHTML(product) {
    return `
        <div class="row">
            <div class="col-lg-6">
                <div class="product-gallery">
                    <div class="main-image">
                        <img id="main-product-image" src="Products/${product.id}/${product.images[0]}" alt="${product.name}">
                    </div>
                    <div class="thumbnail-images">
                        ${product.images.map((img, index) => `
                            <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">
                                <img src="Products/${product.id}/${img}" alt="${product.name} ${index + 1}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <h1 class="mb-3">${product.name}</h1>
                <p class="text-muted mb-4">${product.description}</p>
                
                <div class="product-price mb-4">
                    <span class="price-current">$${product.price}</span>
                    <span class="price-original">$${product.originalPrice}</span>
                    <span class="badge bg-danger ms-2">${Math.round((1 - product.price/product.originalPrice) * 100)}% OFF</span>
                </div>

                <div class="variant-selector mb-4">
                    <h6 class="mb-3">Size:</h6>
                    <div class="variant-options">
                        ${product.variants.sizes.map(size => `
                            <button class="variant-option ${size === 'M' ? 'selected' : ''}" onclick="selectVariant(this, 'size')">${size}</button>
                        `).join('')}
                    </div>
                </div>

                <div class="variant-selector mb-4">
                    <h6 class="mb-3">Color:</h6>
                    <div class="variant-options">
                        ${product.variants.colors.map(color => `
                            <button class="variant-option ${color === 'Black' ? 'selected' : ''}" onclick="selectVariant(this, 'color')">${color}</button>
                        `).join('')}
                    </div>
                </div>

                <div class="d-flex gap-3 mb-4">
                    <button class="btn btn-primary btn-lg flex-fill" onclick="addToCartWithVariants(${product.id})">
                        <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                    </button>
                    <button class="btn btn-outline-primary btn-lg" onclick="buyNow(${product.id})">
                        Buy Now
                    </button>
                </div>

                <div class="product-features">
                    <h6 class="mb-3">Product Features:</h6>
                    <ul class="list-unstyled">
                        <li><i class="fas fa-check text-success me-2"></i>100% Premium Cotton</li>
                        <li><i class="fas fa-check text-success me-2"></i>Machine Washable</li>
                        <li><i class="fas fa-check text-success me-2"></i>Comfortable Fit</li>
                        <li><i class="fas fa-check text-success me-2"></i>Durable Print</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

// Initialize product gallery
function initializeGallery(product) {
    // Gallery functionality handled by inline functions
}

// Change main product image
function changeMainImage(imageSrc, thumbnailElement) {
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) {
        mainImage.src = `Products/${getCurrentProductId()}/${imageSrc}`;
        
        // Update active thumbnail
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.classList.remove('active');
        });
        thumbnailElement.classList.add('active');
    }
}

// Get current product ID from URL
function getCurrentProductId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Select variant
function selectVariant(element, type) {
    const parent = element.parentElement;
    parent.querySelectorAll('.variant-option').forEach(option => {
        option.classList.remove('selected');
    });
    element.classList.add('selected');
}

// Add to cart with variants
function addToCartWithVariants(productId) {
    const selectedSize = document.querySelector('.variant-selector:nth-child(1) .variant-option.selected').textContent;
    const selectedColor = document.querySelector('.variant-selector:nth-child(2) .variant-option.selected').textContent;
    addToCart(productId, 1, selectedSize, selectedColor);
}

// Buy now functionality
function buyNow(productId) {
    addToCartWithVariants(productId);
    window.location.href = 'cart.html';
}

// Checkout functionality
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    showToast('Redirecting to checkout...', 'success');
    // In a real application, this would redirect to a checkout page
    setTimeout(() => {
        alert('Checkout functionality would be implemented here. This is a demo.');
    }, 1000);
}

// Newsletter subscription
function initializeEventListeners() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            showToast('Thank you for subscribing!', 'success');
            this.reset();
        });
    }

    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Message sent successfully!', 'success');
            this.reset();
        });
    }
}

// Toast notification system
function showToast(message, type = 'success') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle text-success' : 'fa-exclamation-circle text-danger'}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Create toast container
function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Search functionality
function searchProducts() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput) return;

    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        
        if (query.length < 2) {
            if (searchResults) searchResults.innerHTML = '';
            return;
        }

        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

        if (searchResults) {
            searchResults.innerHTML = filteredProducts.map(product => `
                <div class="search-result-item p-2 border-bottom">
                    <div class="d-flex align-items-center">
                        <img src="Products/${product.id}/${product.images[0]}" alt="${product.name}" class="me-3" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                        <div>
                            <h6 class="mb-0">${product.name}</h6>
                            <small class="text-muted">$${product.price}</small>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    });
}

// Initialize search when page loads
document.addEventListener('DOMContentLoaded', function() {
    searchProducts();
    initializeAllButtons();
    trackRecentlyViewedFromURL();
});

// Initialize all buttons and interactions
function initializeAllButtons() {
    // Add to cart buttons
    document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.textContent.includes('Add to Cart')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const productId = this.getAttribute('onclick')?.match(/\d+/)?.[0];
                if (productId) {
                    addToCart(parseInt(productId));
                }
            });
        }
    });

    // Quantity controls
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const cartId = parseInt(this.getAttribute('onclick')?.match(/\d+/)?.[0]);
            if (cartId) {
                const isIncrement = this.textContent === '+';
                const cartItem = cart.find(item => item.cartId === cartId);
                if (cartItem) {
                    const newQuantity = isIncrement ? cartItem.quantity + 1 : cartItem.quantity - 1;
                    updateQuantity(cartId, newQuantity);
                }
            }
        });
    });

    // Remove from cart buttons
    document.querySelectorAll('.btn-outline-danger').forEach(btn => {
        if (btn.textContent.includes('trash') || btn.innerHTML.includes('fa-trash')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const cartId = parseInt(this.getAttribute('onclick')?.match(/\d+/)?.[0]);
                if (cartId) {
                    removeFromCart(cartId);
                }
            });
        }
    });

    // Newsletter forms
    document.querySelectorAll('#newsletter-form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                showToast('Thank you for subscribing!', 'success');
                this.reset();
            }
        });
    });

    // Contact forms
    document.querySelectorAll('#contact-form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Message sent successfully!', 'success');
            this.reset();
        });
    });
}

// Track recently viewed from URL parameters
function trackRecentlyViewedFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (productId) {
        trackRecentlyViewed(parseInt(productId));
    }
}
