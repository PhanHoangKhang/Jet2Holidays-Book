const cartContainer = document.getElementById("cart-items");
const totalDisplay = document.getElementById("cart-total");
const cartSummary = document.querySelector('.cart-summary')
const noProduct = document.querySelector('.continue-shopping')
const suggestion = document.querySelector('.suggestion-books')


const items = [];

function saveCart() {
  localStorage.setItem('cartItems', JSON.stringify(items))
}

const saved = localStorage.getItem('cartItems')

if (saved) {
  items.length = 0;
  items.push(...JSON.parse(saved))
}

function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  if (items.length > 0) {
    cartSummary.style.display = 'flex'
    noProduct.style.display = 'none'
    suggestion.style.display = 'none'
      items.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
          <a href="/shopping/item/${item.productId}"><img src="${item.image}" alt="${item.title}"></a>
          <p>${item.title}</p>
          <p>${item.price.toLocaleString()} VND</p>
          <div class="quantity-btn">
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
          </div>
          <p>${itemTotal.toLocaleString()} VND</p>
          <img src="../assets/delete.png" class="delete" alt="delete">
        `;
        cartContainer.appendChild(div);
      });
  }
  else {
    cartSummary.style.display = 'none'
    noProduct.style.display = 'block'
    suggestion.style.display = 'flex'
    cartContainer.innerHTML = '<p class="no-product">There is no product in your cart</p>'
  }

  totalDisplay.textContent = total.toLocaleString() + " VND";
  
}

function changeQuantity(index, amount) {
  items[index].quantity += amount;
  if (items[index].quantity < 1) items.splice(index, 1);;

  saveCart()
  renderCart();
}

renderCart();

function updateCartCount() {
    const cartNumEl = document.querySelector(".cart-num");
    if (!cartNumEl) return;

    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    let total = 0;

    if (Array.isArray(cartItems)) {
      cartItems.forEach(item => {
        // nếu có quantity thì cộng quantity
        if (item.quantity) {
          total += 1;
        }
      });
    }

    cartNumEl.textContent = total;
  }

// remove item 
cartContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const itemDiv = e.target.closest(".cart-item");
    const index = Array.from(cartContainer.children).indexOf(itemDiv);

    items.splice(index, 1); // remove from array
    
    saveCart()
    renderCart(); 
    updateCartCount();
  }
});

