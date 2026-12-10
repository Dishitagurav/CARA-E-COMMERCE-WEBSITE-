
const products = [
  {
    id: 0,
    name: "Cream Casual Shirt",
    price: 799,
    image: "img/products/f1.jpg",
    description: "A timeless cream shirt for elegant everyday styling."
  },
  {
    id: 1,
    name: "Black Fitted Top",
    price: 899,
    image: "img/products/f2.jpg",
    description: "A stylish black fitted top for a sleek casual look."
  },
  {
    id: 2,
    name: "Dusty Pink Top",
    price: 749,
    image: "img/products/f3.jpg",
    description: "A soft pink top for effortless everyday outfits."
  },
  {
    id: 3,
    name: "Beige Textured Top",
    price: 999,
    image: "img/products/f4.jpg",
    description: "A textured beige top with a subtle elegant look."
  },
  {
    id: 4,
    name: "Brown Wide-Leg Trousers",
    price: 1099,
    image: "img/products/n1.jpg",
    description: "Comfortable brown trousers for a chic everyday look."
  },
  {
    id: 5,
    name: "Cream Floral Dress",
    price: 949,
    image: "img/products/n2.jpg",
    description: "A delicate floral dress for a graceful look."
  },
  {
    id: 6,
    name: "Beige Tie-Waist Trousers",
    price: 849,
    image: "img/products/n3.jpg",
    description: "Relaxed beige trousers with a stylish waist detail."
  },
  {
    id: 7,
    name: "White Casual T-Shirt",
    price: 799,
    image: "img/products/n4.jpg",
    description: "A simple white T-shirt for everyday comfort."
  }
];
window.products = products;

// ==================== PRODUCT DISPLAY ====================

function createProductCard(product) {
return   <div class="pro" onclick="openProduct(${product.id})">   <img src="${product.image}" alt="${product.name}"   onerror="this.style.display='none'">   <div class="des">   <span>CARA Collection</span>   <h5>${product.name}</h5>   <div class="star">★★★★★</div>   <h4>₹${product.price.toLocaleString("en-IN")}</h4>   </div>   <a href="sproduct.html?id=${product.id}" class="cart"   aria-label="View ${product.name}"   onclick="event.stopPropagation()">   <i class="fa-solid fa-bag-shopping"></i>   </a>   </div>  ;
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
window.location.href = sproduct.html?id=${id};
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
