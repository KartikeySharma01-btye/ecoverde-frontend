// assets/js/api.js

/**
 * Dummy data representing a product catalog from a MongoDB/Express backend.
 * Includes the critical impactMetrics for the tracker.
 */
const DUMMY_PRODUCTS = [
    {
        id: 1,
        name: "Organic Hemp Shopping Bag",
        price: 19.99,
        image: "assets/img/bag.jpg", // Placeholder
        description: "Durable, reusable bag made from 100% organic hemp. Replaces thousands of plastic bags.",
        sustainabilityTags: ["Plastic-Free", "Organic", "Zero-Waste"],
        rating: 4.8,
        impactMetrics: {
            plasticReducedKg: 0.15, // 150 grams
            co2SavedKg: 0.5,
            waterSavedLiters: 100,
        }
    },
    {
        id: 2,
        name: "Bamboo Toothbrush Set (4-pack)",
        price: 12.50,
        image: "assets/img/toothbrush.jpg", // Placeholder
        description: "Biodegradable handle and plant-based bristles. A simple switch for a greener bathroom.",
        sustainabilityTags: ["Biodegradable", "Vegan", "Plastic-Free"],
        rating: 4.5,
        impactMetrics: {
            plasticReducedKg: 0.08, // 80 grams
            co2SavedKg: 0.1,
            waterSavedLiters: 10,
        }
    },
    // Add more dummy products here...
];

/**
 * Simulates fetching all products from an API.
 * @returns {Promise<Array>} A promise that resolves with the product list.
 */
export const fetchProducts = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(DUMMY_PRODUCTS);
        }, 300); // Simulate network latency
    });
};

/**
 * Simulates fetching a single product by ID.
 * @param {number} id The product ID.
 * @returns {Promise<Object>} A promise that resolves with the single product data.
 */
export const fetchProductById = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = DUMMY_PRODUCTS.find(p => p.id === parseInt(id));
            if (product) {
                resolve(product);
            } else {
                reject(new Error("Product not found"));
            }
        }, 300);
    });
};