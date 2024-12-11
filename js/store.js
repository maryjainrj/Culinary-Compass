// student name : Gurijala Sunil
// student number: 9030441

const products = [
  {
    id: 1,
    name: "Non-Stick Frying Pan",
    price: 34.99,
    image: "assets/pan image.jpg",
  },
  {
    id: 2,
    name: "Electric Kettle",
    price: 49.99,
    image: "assets/Electric Kettle.jpg",
  },
  {
    id: 3,
    name: "Kitchen Blender",
    price: 79.99,
    image: "assets/Kitchen Blender.jpg",
  },
  {
    id: 4,
    name: "Wooden Cutting Board",
    price: 24.99,
    image: "assets/Wooden Cutting Board.jpg",
  },
  {
    id: 5,
    name: "Stainless Steel Mixer",
    price: 129.99,
    image: "assets/Stainless Steel Mixer.jpg",
  },
  {
    id: 6,
    name: "Espresso Machine",
    price: 249.99,
    image: "assets/Espresso Machine.jpg",
  },
  {
    id: 7,
    name: "Air Fryer",
    price: 109.99,
    image: "assets/Air Fryer.jpg",
  },
  {
    id: 8,
    name: "Stainless Steel Toaster",
    price: 44.99,
    image: "assets/Stainless Steel Toaster.jpg",
  },
  {
    id: 9,
    name: "Food Processor",
    price: 149.99,
    image: "assets/Food Processor.jpg",
  },
  {
    id: 10,
    name: "Microwave Oven",
    price: 99.99,
    image: "assets/Microwave Oven.jpg",
  },
  {
    id: 11,
    name: "Rice Cooker",
    price: 69.99,
    image: "assets/Rice Cooker.jpg",
  },
  {
    id: 12,
    name: "Grinder Mixer ",
    price: 199.99,
    image: "assets/Grinder Mixer.jpg",
  },
  {
    id: 13,
    name: "Slow Cooker",
    price: 59.99,
    image: "assets/Slow Cooker.jpg",
  },
  {
    id: 14,
    name: "Electric Grill",
    price: 89.5,
    image: "assets/Electric Grill.jpg",
  },
  {
    id: 15,
    name: "Pressure Cooker",
    price: 119.99,
    image: "assets/Pressure Cooker.jpg",
  },
];

const productGrid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutModal = document.getElementById("checkout-modal");
const checkoutForm = document.getElementById("checkout-form");
const cartSection = document.querySelector(".cart-section");

let cart = [];

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <div class="product-buttons">
                        <button onclick="addToCart(${
                          product.id
                        })" class="add-to-cart">
                            Add to Cart
                        </button>
                        <button onclick="buyNow(${product.id})" class="buy-now">
                            Buy Now
                        </button>
                    </div>
                </div>
            `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = cart
    .map(
      (item) => `
                <li>
                    ${item.name} - $${item.price.toFixed(2)} x ${item.quantity}
                    <button onclick="removeFromCart(${
                      item.id
                    })" class="remove-item">Remove</button>
                </li>
            `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Show checkout button if cart is not empty
  if (cart.length > 0) {
    const checkoutButton = document.createElement("button");
    checkoutButton.textContent = "Proceed to Checkout";
    checkoutButton.classList.add("checkout-button");
    checkoutButton.onclick = openCheckoutModal;

    // Remove any existing checkout button first
    const existingCheckoutButton = document.querySelector(".checkout-button");
    if (existingCheckoutButton) {
      existingCheckoutButton.remove();
    }

    cartSection.appendChild(checkoutButton);
  } else {
    // Remove checkout button if cart is empty
    const existingCheckoutButton = document.querySelector(".checkout-button");
    if (existingCheckoutButton) {
      existingCheckoutButton.remove();
    }
  }
}

function buyNow(productId) {
  const product = products.find((p) => p.id === productId);

  // Clear existing cart
  cart = [];

  // Add the selected product to cart with quantity 1
  cart.push({ ...product, quantity: 1 });

  // Update cart
  updateCart();

  // Open checkout modal immediately
  openCheckoutModal();
}

function openCheckoutModal() {
  checkoutModal.style.display = "block";

  // Populate checkout summary
  const checkoutSummary = document.getElementById("checkout-summary");
  checkoutSummary.innerHTML = cart
    .map(
      (item) => `${item.name} - $${item.price.toFixed(2)} x ${item.quantity}`
    )
    .join("<br>");

  const checkoutTotal = document.getElementById("checkout-total");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

function closeCheckoutModal() {
  checkoutModal.style.display = "none";
}

function processCheckout(event) {
  event.preventDefault();

  // Collect form data
  const firstName = document.getElementById("first-name").value;
  const lastName = document.getElementById("last-name").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;

  // Basic form validation
  if (!firstName || !lastName || !email || !address) {
    alert("Please fill in all fields");
    return;
  }

  // Close the checkout modal
  closeCheckoutModal();

  // Create download dialog with progressbar
  $("<div>")
    .attr("id", "download-dialog")
    .appendTo("body")
    .dialog({
      title: "Processing Order",
      modal: true,
      width: 400,
      close: function () {
        $(this).remove();
      },
      create: function () {
        // Add progressbar
        const progressbar = $("<div>")
          .progressbar({
            value: false,
          })
          .appendTo($(this));

        // Simulate order processing
        setTimeout(() => {
          progressbar.progressbar("option", "value", 100);

          // Close dialog and show confirmation
          setTimeout(() => {
            $("#download-dialog").dialog("close");

            // Show final confirmation alert
            alert(`Thank you for your purchase, ${firstName}! 
Your order of $${cartTotal.textContent} has been processed.`);

            // Clear cart
            cart = [];
            updateCart();
          }, 500);
        }, 2000); // Simulates a 2-second processing time
      },
      buttons: [
        {
          text: "Cancel",
          click: function () {
            $(this).dialog("close");
          },
        },
      ],
    });
}

// Event listener for checkout form
checkoutForm.addEventListener("submit", processCheckout);

// Close modal when clicking outside
window.onclick = function (event) {
  if (event.target == checkoutModal) {
    closeCheckoutModal();
  }
};

// Initial render of products
renderProducts();
