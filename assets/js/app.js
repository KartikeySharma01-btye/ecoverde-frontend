/**
 * EcoVerde E-commerce Frontend Application Logic (app.js)
 * Implements product data, rendering, and cart management.
 */

// --- 1. PRODUCT DATA ---
const PRODUCTS = [
    { 
        id: 1, 
        name: 'Organic Hemp Shopping Bag', 
        price: 19.99, 
        image: 'assets/img/organic-bag.png', 
        tag: 'Plastic-Free',
        impactMetrics: { plasticReducedKg: 0.15, co2SavedKg: 0.5 },
        description: 'A durable, reusable bag made from 100% organic hemp. Replaces hundreds of single-use plastic bags. Perfect for groceries and daily errands.'
    },
    { 
        id: 2, 
        name: 'Bamboo Toothbrush Set (4-Pack)', 
        price: 12.50, 
        image: 'assets/img/utensils.png', 
        tag: 'Biodegradable',
        impactMetrics: { plasticReducedKg: 0.08, co2SavedKg: 0.1 },
        description: 'A set of four ergonomic toothbrushes with plant-based bristles. The handle is 100% compostable Moso bamboo.'
    },
    { 
        id: 3, 
        name: 'Insulated Steel Water Bottle', 
        price: 29.99, 
        image: 'assets/img/water-bottle.png', 
        tag: 'Zero-Waste',
        impactMetrics: { plasticReducedKg: 0.05, co2SavedKg: 0.2 },
        description: 'Keeps drinks hot for 12 hours or cold for 24 hours. Made from durable, food-grade stainless steel. Guaranteed leak-proof.'
    },
    { 
        id: 4, 
        name: 'Portable Bamboo Utensil Set', 
        price: 15.00, 
        image: 'assets/img/utensil.png', 
        tag: 'Plastic-Free',
        impactMetrics: { plasticReducedKg: 0.04, co2SavedKg: 0.05 },
        description: 'Includes a fork, spoon, knife, and chopsticks in a compact organic cotton pouch. Say no to disposable plastic cutlery.'
    },
    { 
        id: 5, 
        name: 'Natural Beeswax Food Wraps (S/M/L)', 
        price: 24.99, 
        image: 'assets/img/beeswax-wrap.png', 
        tag: 'Reusable',
        impactMetrics: { plasticReducedKg: 0.2, co2SavedKg: 0.02 },
        description: 'The sustainable alternative to plastic wrap. Made with organic cotton, responsibly sourced beeswax, jojoba oil, and tree resin.'
    },
    { 
        id: 6, 
        name: 'Sustainable Coffee Beans (1kg)', 
        price: 35.00, 
        image: 'assets/img/coffee-beans.png', 
        tag: 'Ethically Sourced',
        impactMetrics: { plasticReducedKg: 0.01, co2SavedKg: 0.8 },
        description: 'Fair Trade, organically grown coffee beans sourced from a cooperative in Colombia. Packaged in a compostable bag.'
    }

];

// --- 2. CART MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('ecoverdeCart')) || [];

const saveCart = () => {
    localStorage.setItem('ecoverdeCart', JSON.stringify(cart));
    updateCartCount();
};

const updateCartCount = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = `(${totalItems})`;
    }
};

const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    saveCart();
    alert(`${product.name} added to cart! Total items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}`);
};
const removeCartItem = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
};

const updateCartQuantity = (productId, quantity) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        saveCart();
    }
};


// --- 3. PRODUCT RENDERING LOGIC ---

// Helper function to create the HTML for a single product card
const createProductCard = (product) => {
    return `
        <div class="product-card">
            <a href="product-detail.html?id=${product.id}">
                <div class="product-card-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" style="height: 180px;">
                </div>
            </a>
            <div class="card-body">
                <div class="card-tag" style="background-color: var(--color-primary);">${product.tag || 'Eco-Friendly'}</div>
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="cta-button" style="width: 100%; font-size: 0.9rem;" onclick="window.app.addToCart(${JSON.stringify(product).replace(/"/g, "'")}, 1)">Quick Add</button>
            </div>
        </div>
    `;
};

// Main function to render products into a specified container
const renderProducts = (containerElement, productList = PRODUCTS) => {
    if (containerElement) {
        if (productList.length === 0) {
             containerElement.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">No products found matching your criteria.</p>';
        } else {
            containerElement.innerHTML = productList.map(createProductCard).join('');
        }
    }
};

// --- 4. CATALOG PAGE SPECIFIC LOGIC (Sorting and Filtering) ---

const handleCatalogFilters = () => {
    const container = document.getElementById('product-grid-container');
    if (!container) return; // Only run on catalog page

    const sortBy = document.getElementById('sort-by');
    const searchInput = document.getElementById('search-input');
    
    // Function to apply all filters/sorts
    const applyFilters = () => {
        let filteredProducts = PRODUCTS;

        // 1. Search Filter
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filteredProducts = filteredProducts.filter(p => 
                p.name.toLowerCase().includes(searchTerm) || 
                p.tag.toLowerCase().includes(searchTerm) ||
                p.description.toLowerCase().includes(searchTerm)
            );
        }

        // 2. Sorting
        const sortValue = sortBy.value;
        if (sortValue === 'price-asc') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-desc') {
            filteredProducts.sort((a, b) => b.price - a.price);
        } else if (sortValue === 'impact-desc') {
            // Sort by a combined impact metric (e.g., total kg saved)
            filteredProducts.sort((a, b) => 
                (b.impactMetrics.plasticReducedKg + b.impactMetrics.co2SavedKg) - 
                (a.impactMetrics.plasticReducedKg + a.impactMetrics.co2SavedKg)
            );
        }
        
        renderProducts(container, filteredProducts);
    };

    // Attach event listeners
    if (sortBy) sortBy.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);

    // Initial render
    applyFilters(); 
};


// --- 5. INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Check if we are on the Catalog page and run specific logic
    if (document.getElementById('product-grid-container')) {
        handleCatalogFilters(); // This function calls renderProducts()
    }
});

// Expose necessary functions globally for use in HTML (onclick, etc.)
window.app = {
    PRODUCTS,
    addToCart,
    updateCartCount,
    renderProducts,
    handleCatalogFilters,
    getCart: () => cart,
    getProductById: (id) => PRODUCTS.find(p => p.id === parseInt(id)), 
    // CRITICAL ADDITIONS for cart page functionality:
    removeCartItem,
    updateCartQuantity,
};