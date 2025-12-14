/**
 * EcoVerde E-commerce Product Detail Page Logic (product-detail.js)
 * Fetches product data based on URL parameter and renders the detail view.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the Product ID from the URL Query Parameter
    const urlParams = new URLSearchParams(window.location.search);
    // Use window.app.getProductById, which handles the parsing, but let's be safe.
    const productId = urlParams.get('id'); 

    if (!productId) {
        renderNotFound('Product ID is missing from the URL.');
        return;
    }

    // 2. Fetch the product using the exposed global helper function from app.js
    const product = window.app.getProductById(productId);

    if (!product) {
        renderNotFound('No product matches the ID: ' + productId);
        return;
    }

    // 3. Render the Product Details
    renderProductDetails(product);
});

// Helper function for error state
function renderNotFound(message) {
    const container = document.getElementById('product-detail-container');
    if (container) {
        container.innerHTML = `
            <h2 style="color: var(--color-error); text-align: center;">Product Not Found</h2>
            <p style="text-align: center;">${message}</p>
        `;
    }
}

// Function to generate and inject the HTML for the product
function renderProductDetails(product) {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    // Use the exposed addToCart function, ensuring we pass a clean product object
    const addToCartCall = `window.app.addToCart({ id: ${product.id}, name: '${product.name.replace(/'/g, "\\'")}', image: '${product.image}' }, parseInt(document.getElementById('quantity-input').value))`;

    // Calculate a simple 'Environmental Score' for display
    const impactScore = (product.impactMetrics.plasticReducedKg * 10) + (product.impactMetrics.co2SavedKg * 5);
    const scoreText = impactScore > 2.0 ? 'High' : (impactScore > 0.5 ? 'Medium' : 'Low');

    container.innerHTML = `
        <div class="detail-grid">
            <div class="detail-image-column">
                <img src="${product.image}" alt="${product.name}" class="product-main-image">
                <p class="image-source-note">Image: ${product.image}</p>
            </div>
            
            <div class="detail-info-column">
                <span class="card-tag" style="background-color: var(--color-primary);">${product.tag}</span>
                <h1 style="margin-top: 0.5rem;">${product.name}</h1>
                <p class="price-large">$${product.price.toFixed(2)}</p>
                
                <p class="product-description">${product.description}</p>
                
                <div class="impact-metrics-box">
                    <h3>🌱 Environmental Impact Score: ${scoreText}</h3>
                    <p>
                        <strong>Plastic Reduced:</strong> ${product.impactMetrics.plasticReducedKg.toFixed(2)} kg (approx.)<br>
                        <strong>CO2 Saved:</strong> ${product.impactMetrics.co2SavedKg.toFixed(2)} kg (approx.)
                    </p>
                    <small>Based on average consumer substitution.</small>
                </div>

                <div class="action-section">
                    <input type="number" id="quantity-input" value="1" min="1" max="10" style="width: 80px; padding: 0.8rem; text-align: center;">
                    <button 
                        class="cta-button primary-button" 
                        onclick="${addToCartCall}"
                        style="flex-grow: 1; margin-left: 1rem;">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;

    // Update the browser tab title
    document.title = `${product.name} | EcoVerde`;
}