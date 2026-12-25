const products = [
    { id: 1, name: "Milk", price: 60, emoji: "🥛" },
    { id: 2, name: "Bread", price: 40, emoji: "🍞" },
    { id: 3, name: "Apple", price: 120, emoji: "🍎" },
    { id: 4, name: "Eggs", price: 80, emoji: "🥚" },
    { id: 5, name: "Rice", price: 150, emoji: "🍚" },
    { id: 6, name: "Juice", price: 90, emoji: "🧃" }
];

const productGrid = document.getElementById("productGrid");

let currentRoom = null;

// Display products
function displayProducts() {

    productGrid.innerHTML = "";

    products.forEach(product => {

        productGrid.innerHTML += `
            <div class="product-card">

                <h2>${product.emoji}</h2>

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });
}


// Initialize dashboard
function initializeDashboard(roomCode) {

    const savedRoom = localStorage.getItem("cartshare_" + roomCode);

    if (!savedRoom) return;

    currentRoom = JSON.parse(savedRoom);

    displayProducts();
    displayCart();
    displayActivity();

}


// Save room data
function saveRoom() {

    localStorage.setItem(
        "cartshare_" + currentRoom.code,
        JSON.stringify(currentRoom)
    );

}


// Add product to cart
function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    const existingItem = currentRoom.items.find(
        item => item.id === productId
    );

    const username = localStorage.getItem("currentUser");

    if (existingItem) {

        existingItem.quantity++;

    } else {

        currentRoom.items.push({

            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            quantity: 1,
            addedBy: username

        });

    }

    currentRoom.activity.unshift(
        username + " added " + product.name
    );

    saveRoom();

    displayCart();
    displayActivity();

}


// Display cart
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (currentRoom.items.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    currentRoom.items.forEach(item => {

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <strong>${item.emoji} ${item.name}</strong>

                    <p>₹${item.price} × ${item.quantity}</p>

                    <small>Added by: ${item.addedBy}</small>

                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button onclick="removeItem(${item.id})">🗑️</button>

                </div>

            </div>

        `;

    });

    calculateTotal();

}


// Change quantity
function changeQuantity(productId, change) {

    const item = currentRoom.items.find(
        item => item.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeItem(productId);
        return;

    }

    const username = localStorage.getItem("currentUser");

    currentRoom.activity.unshift(
        username + " updated " + item.name + " quantity"
    );

    saveRoom();

    displayCart();
    displayActivity();

}


// Remove item
function removeItem(productId) {

    const item = currentRoom.items.find(
        item => item.id === productId
    );

    if (!item) return;

    const username = localStorage.getItem("currentUser");

    currentRoom.items = currentRoom.items.filter(
        item => item.id !== productId
    );

    currentRoom.activity.unshift(
        username + " removed " + item.name
    );

    saveRoom();

    displayCart();
    displayActivity();

}


// Calculate total
function calculateTotal() {

    const total = currentRoom.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("totalAmount").textContent = total;

    // Delivery threshold
    const threshold = 1000;

    const progress = Math.min((total / threshold) * 100, 100);

    document.getElementById("progressBar").style.width = progress + "%";

    const remaining = Math.max(threshold - total, 0);

    if (total >= threshold) {

        document.getElementById("deliveryMessage").textContent =
            "🎉 Congratulations! Free delivery unlocked!";

        document.getElementById("remainingAmount").textContent = "";

    } else {

        document.getElementById("deliveryMessage").textContent =
            "Add more products to unlock free delivery.";

        document.getElementById("remainingAmount").textContent =
            "Shop for ₹" + remaining + " more.";

    }

}


// Initially display products
displayProducts();
// Synchronize cart between browser tabs

window.addEventListener("storage", function(event) {

    if (currentRoom && event.key === "cartshare_" + currentRoom.code) {

        if (event.newValue) {

            currentRoom = JSON.parse(event.newValue);

            displayCart();
            displayActivity();

        }

    }

});
function generateReceipt() {

    const receipt = document.getElementById("receipt");
    const details = document.getElementById("receiptDetails");

    const total = currentRoom.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const date = new Date().toLocaleString();

    let tableRows = "";

    currentRoom.items.forEach(item => {

        tableRows += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price}</td>
                <td>₹${item.price * item.quantity}</td>
                <td>${item.addedBy}</td>
            </tr>
        `;

    });
}
    function generateReceipt() {

    const receipt = document.getElementById("receipt");
    const details = document.getElementById("receiptDetails");

    const total = currentRoom.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const date = new Date().toLocaleString();

    let tableRows = "";

    currentRoom.items.forEach(item => {

        tableRows += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price}</td>
                <td>₹${item.price * item.quantity}</td>
                <td>${item.addedBy}</td>
            </tr>
        `;

    });
    
    details.innerHTML = `

        <p><strong>Room Code:</strong> ${currentRoom.code}</p>

        <p><strong>Date:</strong> ${date}</p>

        <p><strong>Participants:</strong>
            ${currentRoom.members.join(", ")}
        </p>

        <table class="receipt-table">

            <thead>
                <tr>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                    <th>Added By</th>
                </tr>
            </thead>

            <tbody>
                ${tableRows}
            </tbody>

        </table>

        <div class="receipt-total">
            <h2>Total: ₹${total}</h2>
        </div>

    `;

    receipt.classList.remove("hidden");

    window.print();

}
document.getElementById("generateReceiptBtn")
    .addEventListener("click", generateReceipt);