

// ==================== CARA WEBSITE JAVASCRIPT ====================

// Product details
const products = [
  {
    id: 0,
    name: "Graphic Casual T-Shirt",
    price: 799,
    image: "img/products/f1.jpg",
    description: "A comfortable everyday T-shirt with a stylish graphic design."
  },
  {
    id: 1,
    name: "Summer Printed Shirt",
    price: 899,
    image: "img/products/f2.jpg",
    description: "A stylish printed shirt for your casual summer looks."
  },
  {
    id: 2,
    name: "Everyday Style Tee",
    price: 749,
    image: "img/products/f3.jpg",
    description: "A versatile T-shirt designed for everyday comfort."
  },
  {
    id: 3,
    name: "Modern Casual Shirt",
    price: 999,
    image: "img/products/f4.jpg",
    description: "A modern casual shirt that is easy to style."
  },
  {
    id: 4,
    name: "Classic Cotton Shirt",
    price: 1099,
    image: "img/products/n1.jpg",
    description: "A classic wardrobe essential for a relaxed look."
  },
  {
    id: 5,
    name: "Weekend Printed Shirt",
    price: 949,
    image: "img/products/n2.jpg",
    description: "A printed style made for casual weekend outfits."
  },
  {
    id: 6,
    name: "Relaxed Fit Top",
    price: 849,
    image: "img/products/n3.jpg",
    description: "A relaxed everyday piece with an easy fit."
  },
  {
    id: 7,
    name: "New Season T-Shirt",
    price: 799,
    image: "img/products/n4.jpg",
    description: "A fresh casual style for your everyday wardrobe."
  }
];

window.products = products;

// ==================== PRODUCT DISPLAY ====================

function createProductCard(product) {
  return `
    <div class="pro" onclick="openProduct(${product.id})">
      <img src="${product.image}" alt="${product.name}"
           onerror="this.style.display='none'">
      <div class="des">
        <span>CARA Collection</span>
        <h5>${product.name}</h5>
        <div class="star">★★★★★</div>
        <h4>₹${product.price.toLocaleString("en-IN")}</h4>
      </div>
      <a href="sproduct.html?id=${product.id}" class="cart"
         aria-label="View ${product.name}"
         onclick="event.stopPropagation()">
        <i class="fa-solid fa-bag-shopping"></i>
      </a>
    </div>
  `;
}

function renderProducts() {
  const featured = document.getElementById("featured-products");
  const newProducts = document.getElementById("new-products");
  const shopProducts = document.getElementById("shop-products");

  if (featured) {
    featured.innerHTML = products.slice(0, 4)
      .map(createProductCard).join("");
  }

  if (newProducts) {
    newProducts.innerHTML = products.slice(4, 8)
      .map(createProductCard).join("");
  }

  if (shopProducts) {
    shopProducts.innerHTML = products
      .map(createProductCard).join("");
  }
}

function openProduct(id) {
  window.location.href = `sproduct.html?id=${id}`;
}

// ==================== MOBILE NAVIGATION ====================

const bar = document.getElementById("bar");
const close = document.getElementById("close");
const navbar = document.getElementById("navbar");

if (bar && navbar) {
  bar.addEventListener("click", () => {
    navbar.classList.add("active");
  });
}

if (close && navbar) {
  close.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
}

// ==================== CART STORAGE ====================

const CART_KEY = "caraCart";

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(id, quantity, size) {
  const product = products.find(item => item.id === Number(id));

  if (!product) return;

  const cart = getCart();
  const existingItem = cart.find(
    item => item.id === product.id && item.size === size
  );

  if (existingItem) {
    existingItem.qty += quantity;
  } else {
    cart.push({
      id: product.id,
      qty: quantity,
      size: size
    });
  }

  saveCart(cart);
  alert("Product added to your cart!");
}

// ==================== SINGLE PRODUCT PAGE ====================

function renderProductDetails() {
  const detailBox = document.getElementById("product-detail");
  const mainImage = document.getElementById("MainImg");

  if (!detailBox) return;

  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id") || 0);

  const product = products.find(item => item.id === productId);

  if (!product) {
    detailBox.innerHTML = "<h3>Product not found.</h3>";
    return;
  }

  if (mainImage) {
    mainImage.src = product.image;
    mainImage.alt = product.name;
    mainImage.onerror = function () {
      this.style.display = "none";
    };
  }

  detailBox.innerHTML = `
    <h6>Home / Shop</h6>
    <h4>${product.name}</h4>
    <h2>₹${product.price.toLocaleString("en-IN")}</h2>

    <select id="product-size">
      <option value="">Select Size</option>
      <option value="S">Small (S)</option>
      <option value="M">Medium (M)</option>
      <option value="L">Large (L)</option>
      <option value="XL">Extra Large (XL)</option>
    </select>

    <input type="number" id="product-quantity"
           value="1" min="1" max="99">

    <button class="normal" id="add-to-cart">Add To Cart</button>

    <h4>Product Details</h4>
    <span>${product.description}</span>
  `;

  const addButton = document.getElementById("add-to-cart");

  addButton.addEventListener("click", () => {
    const size = document.getElementById("product-size").value;
    const quantity = Number(
      document.getElementById("product-quantity").value
    );

    if (!size) {
      alert("Please select a size.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      alert("Please enter a quantity between 1 and 99.");
      return;
    }

    addToCart(product.id, quantity, size);
  });
}

// ==================== CART PAGE ====================

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;

  const cart = getCart();
  let subtotal = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <tr>
        <td colspan="6">Your cart is empty. <a href="shop.html">Continue Shopping</a></td>
      </tr>
    `;
  } else {
    cartItems.innerHTML = cart.map((item, index) => {
      const product = products.find(p => p.id === item.id);

      if (!product) return "";

      const itemTotal = product.price * item.qty;
      subtotal += itemTotal;

      return `
        <tr>
          <td>
            <button class="remove-item" data-index="${index}"
                    aria-label="Remove ${product.name}">×</button>
          </td>
          <td><img src="${product.image}" alt="${product.name}"
                   width="70"></td>
          <td>${product.name}<br><small>Size: ${item.size}</small></td>
          <td>₹${product.price.toLocaleString("en-IN")}</td>
          <td>
            <input type="number" class="cart-quantity"
                   data-index="${index}" value="${item.qty}"
                   min="1" max="99">
          </td>
          <td>₹${itemTotal.toLocaleString("en-IN")}</td>
        </tr>
      `;
    }).join("");
  }

  const cartTotal = document.getElementById("cart-total");
  const finalTotal = document.getElementById("final-total");

  if (cartTotal) {
    cartTotal.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  }

  if (finalTotal) {
    finalTotal.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  }

  // Remove products
  document.querySelectorAll(".remove-item").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      const updatedCart = getCart();
      updatedCart.splice(index, 1);
      saveCart(updatedCart);
      renderCart();
    });
  });

  // Update product quantity
  document.querySelectorAll(".cart-quantity").forEach(input => {
    input.addEventListener("change", () => {
      const index = Number(input.dataset.index);
      const quantity = Math.max(
        1,
        Math.min(99, Math.floor(Number(input.value) || 1))
      );

      const updatedCart = getCart();

      if (updatedCart[index]) {
        updatedCart[index].qty = quantity;
        saveCart(updatedCart);
      }

      renderCart();
    });
  });
}

// ==================== CHECKOUT ====================

const checkoutButton = document.getElementById("checkout");

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (getCart().length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("This is a demo website. Online payments are not connected yet.");
  });
}

// ==================== NEWSLETTER AND CONTACT FORMS ====================

document.querySelectorAll(".newsletter-form, .message-form")
  .forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();

      alert(
        "Thanks! This is a demo form and is not connected to a server, so your details have not been sent."
      );

      form.reset();
    });
  });

// ==================== INITIALIZE WEBSITE ====================

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderProductDetails();
  renderCart();
});
