
const products = [
  { name: "Cartoon Astronaut T-Shirt", price: 78, image: "img/products/f1.jpg" },
  { name: "Summer Printed Shirt", price: 65, image: "img/products/f2.jpg" },
  { name: "Casual Fashion T-Shirt", price: 85, image: "img/products/f3.jpg" },
  { name: "Modern Style Shirt", price: 70, image: "img/products/f4.jpg" },
  { name: "Classic Cotton Shirt", price: 90, image: "img/products/n1.jpg" },
  { name: "Trendy Summer Shirt", price: 75, image: "img/products/n2.jpg" },
  { name: "Casual Printed Shirt", price: 82, image: "img/products/n3.jpg" },
  { name: "New Fashion T-Shirt", price: 95, image: "img/products/n4.jpg" }
];

window.products = products;

const bar = document.getElementById("bar");
const close = document.getElementById("close");
const navbar = document.getElementById("navbar");

if (bar && navbar) {
  bar.addEventListener("click", () => navbar.classList.add("active"));
}

if (close && navbar) {
  close.addEventListener("click", () => navbar.classList.remove("active"));
}

function displayProducts(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map((product, index) => `
    <div class="pro" onclick="location.href='sproduct.html?id=${index}'">
      <img src="${product.image}" alt="${product.name}">
      <div class="des">
        <span>Cara</span>
        <h5>${product.name}</h5>
        <div class="star">★★★★★</div>
        <h4>$${product.price}</h4>
      </div>
    </div>
  `).join("");
}

displayProducts("featured-products", products.slice(0, 4));
displayProducts("new-products", products.slice(4, 8));

function addToCart(index, quantity = 1) {
  const cart = JSON.parse(localStorage.getItem("caraCart") || "[]");
  const product = products[index];
  if (!product) return;

  const existing = cart.find(item => item.name === product.name);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  localStorage.setItem("caraCart", JSON.stringify(cart));
  alert("Product added to cart!");
      }
