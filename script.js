
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  // change emoji when theme changes 
  if(document.body.classList.contains("dark")){
    toggle.textContent="☀️";
  } else{
    toggle.textContent="🌙";
  }
});

// account

const accountBtn = document.getElementById('accountBtn');
const accountMenu = document.getElementById('accountMenu');

accountBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // prevent immediate close
  accountMenu.classList.toggle('show');
});

// Close when clicking outside
document.addEventListener('click', (e) => {
  if (!accountMenu.contains(e.target) && !accountBtn.contains(e.target)) {
    accountMenu.classList.remove('show');
  }
});

const cartIcon = document.getElementById("cartIcon");  // the header cart
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cartTotal");


  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty 🛍️</p>";
    } else {
      cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <span>${item.name}</span>
          <span>₹${item.price}</span>
          <button class="remove-btn" data-index="${index}" style="border:none;background:none;color:#ff4b2b;cursor:pointer;">×</button>
        `;
        cartItemsContainer.appendChild(div);
      });
    }

    cartCount.textContent = cart.length;
    cartTotal.textContent = total;
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // Add to Cart buttons
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const priceString = btn.dataset.price.replace(/[^\d]/g, ""); // remove ₹ and anything non-numeric
    const product = {
      name: btn.dataset.name,
      price: parseInt(priceString)
    };
    cart.push(product);
    updateCartUI();
  });
});


  // Open / Close Cart Drawer
  cartIcon.addEventListener("click", () => cartDrawer.classList.add("open"));
  closeCart.addEventListener("click", () => cartDrawer.classList.remove("open"));

  // Remove item
  cartItemsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-btn")) {
      const index = e.target.dataset.index;
      cart.splice(index, 1);
      updateCartUI();
    }
  });

  updateCartUI();

 
let lastScrollTop = 0;
const header = document.querySelector("header"); // change selector if your header has another class

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // Scrolling Down → Hide Header
    header.classList.add("hide-header");
  } else {
    // Scrolling Up → Show Header
    header.classList.remove("hide-header");
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // avoid negative values
});

// newsletter
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  if (email) {
    alert(`Thank you for subscribing, ${email}! 🎉`);
    e.target.reset();
  }
});

// contach
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for contacting Luna! We’ll get back to you soon.");
  e.target.reset();
});
