/**
 * EcoVerde E-commerce Cart Page Logic (cart.js)
 * Handles rendering the cart contents, calculating totals, and managing cart item updates/removals.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if the necessary container exists before proceeding
    if (document.getElementById('cart-items-container')) {
        renderCart();
    }
});

// Function to generate the HTML for a single item row
const createCartItemRow = (item) => {
    // Get the full product data (needed for price, image, etc.)
    const productData = window.app.PRODUCTS.find(p => p.id === item.id);
    const subtotal = item.quantity * productData.price;
    
    return `
        <div class="cart-item" data-id="${item.id}">
            <div class="item-product-info">
                <img src="${productData.image}" alt="${productData.name}" class="item-image">
                <div class="item-details">
                    <a href="product-detail.html?id=${item.id}" class="item-name">${productData.name}</a>
                    <p class="item-tag">${productData.tag}</p>
                    <button class="remove-button" onclick="window.cart.removeItem(${item.id})">Remove</button>
                </div>
            </div>
            
            <div class="item-price">$${productData.price.toFixed(2)}</div>
            
            <div class="item-quantity">
                <input 
                    type="number" 
                    value="${item.quantity}" 
                    min="1" 
                    onchange="window.cart.updateQuantity(${item.id}, this.value)"
                    class="quantity-input"
                >
            </div>
            
            <div class="item-subtotal">$${subtotal.toFixed(2)}</div>
        </div>
    `;
};

// Main function to render the cart and update totals
const renderCart = () => {
    // Get the current cart state from app.js (exposed globally)
    const cart = window.app.getCart(); 
    const container = document.getElementById('cart-items-container');
    const totalsContainer = document.getElementById('cart-totals');
    
    if (!container || !totalsContainer) return; // Exit if elements are missing

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center;">Your cart is empty! Time to explore our sustainable products.</p>';
        totalsContainer.innerHTML = '';
        window.app.updateCartCount();
        return;
    }

    // Render items
    container.innerHTML = cart.map(createCartItemRow).join('');

    // Calculate totals
    let cartTotal = 0;
    let totalImpact = 0;
    
    cart.forEach(item => {
        const productData = window.app.PRODUCTS.find(p => p.id === item.id);
        cartTotal += item.quantity * productData.price;
        totalImpact += item.quantity * (productData.impactMetrics.plasticReducedKg + productData.impactMetrics.co2SavedKg);
    });
    
    // Render totals summary
    totalsContainer.innerHTML = `
        <div class="cart-summary-line">
            <span>Subtotal:</span>
            <span class="summary-value">$${cartTotal.toFixed(2)}</span>
        </div>
        <div class="cart-summary-line">
            <span>Shipping:</span>
            <span class="summary-value">Free</span>
        </div>
        <div class="cart-summary-line total-line">
            <strong>Order Total:</strong>
            <strong class="summary-value total-value">$${cartTotal.toFixed(2)}</strong>
        </div>
        <p class="eco-impact-note">
            Your order saves approximately <strong>${totalImpact.toFixed(2)} kg</strong> of resources!
        </p>
        <button class="cta-button primary-button checkout-button" onclick="alert('Proceeding to Checkout! (Functionality not yet implemented)')">
            Proceed to Checkout
        </button>
    `;
    
    window.app.updateCartCount();
};

// --- Cart Modification Functions ---

const removeItem = (productId) => {
    window.app.removeCartItem(productId); // Calls a new function we need to add to app.js
    renderCart(); // Re-render the cart UI
};

const updateQuantity = (productId, newQuantity) => {
    const quantity = parseInt(newQuantity);
    if (isNaN(quantity) || quantity < 1) return;
    
    window.app.updateCartQuantity(productId, quantity); // Calls a new function we need to add to app.js
    renderCart(); // Re-render the cart UI
};


// Expose functions for use in HTML (onclick, onchange)
window.cart = {
    renderCart,
    removeItem,
    updateQuantity
};