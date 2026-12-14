const products = [
  {
    id: "smartphone",
    name: "Smartphone",
    price: 15000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: "laptop",
    name: "Laptop",
    price: 50000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: "headphones",
    name: "Headphones",
    price: 2000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: "smartwatch",
    name: "Smart Watch",
    price: 3500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: "speaker",
    name: "Bluetooth Speaker",
    price: 2500,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500"
  },
  {
    id: "keyboard",
    name: "Keyboard",
    price: 1800,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"
  },
  {
    id: "mouse",
    name: "Gaming Mouse",
    price: 1200,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
  },
  {
    id: "tablet",
    name: "Tablet",
    price: 22000,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"
  },
  {
    id: "camera",
    name: "Camera",
    price: 45000,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: "powerbank",
    name: "Power Bank",
    price: 1500,
    image: "https://images.unsplash.com/photo-1609592806596-b43bada2f2aa?w=500"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productContainer = document.getElementById("products");

products.forEach((product, index) => {
  productContainer.innerHTML += `
    <div class="card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${index})">
        Add To Cart
      </button>
    </div>
  `;
});

function addToCart(index) {
  cart.push(products[index]);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert("✅ Product Added To Cart");
}

function updateCartCount() {
  document.getElementById("count").innerText = cart.length;
}

function viewCart() {
  window.location.href = "cart.html";
}

function showOrders() {
  window.location.href = "orders.html";
}

updateCartCount();
