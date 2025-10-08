// --- Mock Product Data ---
const PRODUCTS = [
    // Image paths updated to use product-specific, consistent names
    { id: 1, name: "Luxury Watch", price: 299.99, image: "assets/watch.jpg", description: "Elegant and timeless, a perfect accessory." },
    { id: 2, name: "Noise Cancelling Headphones", price: 149.50, image: "assets/headphone.jpg", description: "Immersive sound with industry-leading noise cancellation." },
    { id: 3, name: "Smart Coffee Mug", price: 89.00, image: "assets/mug.jpg", description: "Keeps your drink at the perfect temperature all day." },
    { id: 4, name: "Ergonomic Desk Chair", price: 450.00, image: "assets/chair.jpg", description: "Supreme comfort for long working hours." },
];

// --- Application State ---
let state = {
    cart: [],
    products: PRODUCTS
};