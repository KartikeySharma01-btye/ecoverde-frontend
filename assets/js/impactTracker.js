// assets/js/impactTracker.js

/**
 * Handles the dynamic calculation and display of environmental impact
 * on the product detail page based on quantity.
 * @param {Object} productImpact - The impact metrics for the product.
 */
export function initializeImpactTracker(productImpact) {
    const quantityInput = document.getElementById('quantity');
    const plasticDisplay = document.getElementById('plastic-reduced');
    const co2Display = document.getElementById('co2-saved');

    if (!quantityInput || !plasticDisplay || !co2Display) {
        console.error("Impact tracker elements not found.");
        return;
    }

    /**
     * Updates the impact display based on the current quantity.
     */
    function updateImpact() {
        const quantity = parseInt(quantityInput.value) || 1;
        if (quantity < 1) {
            quantityInput.value = 1;
            return;
        }

        const totalPlasticGrams = (productImpact.plasticReducedKg * quantity * 1000).toFixed(0);
        const totalCo2Kg = (productImpact.co2SavedKg * quantity).toFixed(1);

        // Update the UI
        plasticDisplay.textContent = `${totalPlasticGrams}g`;
        co2Display.textContent = `${totalCo2Kg} kg`;
    }

    // Event listener for quantity changes
    quantityInput.addEventListener('input', updateImpact);
    
    // Initial load calculation
    updateImpact();
}