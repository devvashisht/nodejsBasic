
const cartItemsContainer = document.getElementById("cart-items");
const totalItemsElement = document.getElementById("total-items");
const totalPriceElement = document.getElementById("total-price");
const cartMessage = document.getElementById("cart-message");

const token = localStorage.getItem("token");

// Format Indian currency
function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(price);
}

// Display messages
function showMessage(message, type = "success") {
    cartMessage.textContent = message;

    cartMessage.className =
        type === "error" ? "error-message" : "success-message";
}

// Fetch cart from backend
async function loadCart() {

    if (!token) {
        cartItemsContainer.textContent =
            "Please login to view your shopping cart.";

        document.getElementById("cart-summary").style.display = "none";
        return;
    }

    try {

        const response = await fetch("/api/cart", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to load cart");
        }

        renderCart(result.data);

    } catch (error) {

        cartItemsContainer.textContent = error.message;
        showMessage(error.message, "error");

    }
}

// Render cart products
function renderCart(cart) {

    cartItemsContainer.innerHTML = "";

    const items = cart.items || [];

    if (items.length === 0) {

        cartItemsContainer.textContent =
            "Your shopping cart is empty.";

    } else {

        items.forEach(item => {

            const product = item.product;

            if (!product) return;

            const card = document.createElement("div");
            card.className = "cart-item";

            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;
            image.className = "cart-product-image";

            const details = document.createElement("div");
            details.className = "cart-product-details";

            const name = document.createElement("h3");
            name.textContent = product.name;

            const price = document.createElement("p");
            price.textContent =
                `Price: ${formatPrice(product.price)}`;

            const subtotal = document.createElement("p");
            subtotal.className = "cart-subtotal";
            subtotal.textContent =
                `Subtotal: ${formatPrice(item.subtotal)}`;

            const quantityControls = document.createElement("div");
            quantityControls.className = "quantity-controls";

            const decreaseButton = document.createElement("button");
            decreaseButton.textContent = "−";
            decreaseButton.dataset.action = "decrease";
            decreaseButton.dataset.productId = product._id;

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            const increaseButton = document.createElement("button");
            increaseButton.textContent = "+";
            increaseButton.dataset.action = "increase";
            increaseButton.dataset.productId = product._id;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.className = "remove-btn";
            removeButton.dataset.action = "remove";
            removeButton.dataset.productId = product._id;

            quantityControls.append(
                decreaseButton,
                quantity,
                increaseButton
            );

            details.append(
                name,
                price,
                subtotal,
                quantityControls,
                removeButton
            );

            card.append(image, details);

            cartItemsContainer.appendChild(card);

        });

    }

    // Update cart summary
    totalItemsElement.textContent = cart.totalItems || 0;

    totalPriceElement.textContent =
        formatPrice(cart.totalPrice || 0);

}

// Handle all cart buttons
cartItemsContainer.addEventListener("click", async (event) => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = button.dataset.productId;
    const action = button.dataset.action;

    button.disabled = true;

    try {

        let response;

        if (action === "increase" || action === "decrease") {

            response = await fetch(
                `/api/cart/items/${productId}`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({ action })
                }
            );

        } else if (action === "remove") {

            response = await fetch(
                `/api/cart/items/${productId}`,
                {
                    method: "DELETE",

                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

        }

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Cart update failed");
        }

        showMessage(result.message || "Cart updated successfully");

        // Fetch latest cart data from MongoDB
        await loadCart();

    } catch (error) {

        showMessage(error.message, "error");

        button.disabled = false;

    }

});

// Load cart when page opens
loadCart();
