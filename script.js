
// Product Details
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "High-quality wireless headphones with clear sound."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Smart watch with modern design and useful features."
    },
    {
        id: 3,
        name: "Laptop",
        price: 45999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        description: "Powerful laptop for study and everyday work."
    },
    {
        id: 4,
        name: "Camera",
        price: 25999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        description: "Capture beautiful photos with this digital camera."
    },
    {
        id: 5,
        name: "Shoes",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable and stylish shoes for everyday use."
    },
    {
        id: 6,
        name: "Backpack",
        price: 899,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "Spacious backpack for college and travel."
    }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Products
function displayProducts(items = products) {
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="viewProduct(${product.id})">
                    View Details
                </button>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Search Products
document.getElementById("searchInput").addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    displayProducts(filteredProducts);
});

// View Product Details
function viewProduct(id) {
    const product = products.find(p => p.id === id);

    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalName").textContent = product.name;
    document.getElementById("modalDescription").textContent = product.description;
    document.getElementById("modalPrice").textContent = "₹" + product.price;

    document.getElementById("modalAddButton").onclick = function() {
        addToCart(id);
        closeModal();
    };

    document.getElementById("productModal").classList.remove("hidden");
}

// Close Popup
function closeModal() {
    document.getElementById("productModal").classList.add("hidden");
}

// Add Product to Cart
function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart();
    alert("Product added to cart!");
}

// Save Cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cartCount").textContent = count;
}

// Show Cart
function showCart() {
    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("cartPage").classList.remove("hidden");

    displayCart();
}

// Display Cart Items
function displayCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const itemTotal = product.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${product.name}</h3>
                    <p>Price: ₹${product.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Subtotal: ₹${itemTotal}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    document.getElementById("totalPrice").textContent =
        "Total: ₹" + total;
}

// Change Quantity
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart();
    displayCart();
}

// Remove Product
function removeItem(id) {
    cart = cart.filter(p => p.id !== id);

    saveCart();
    displayCart();
}

// Show Home Page
function showHome() {
    document.getElementById("cartPage").classList.add("hidden");
    document.getElementById("homePage").classList.remove("hidden");
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with Mini Amazon!");

    cart = [];
    saveCart();
    displayCart();
}

// Initial Display
displayProducts();
updateCartCount();
