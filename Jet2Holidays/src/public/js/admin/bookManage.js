const items = [
  {
    img: "../../assets/atomic-habit.png",
    title: "Atomic Habits",
    price: 200000,
  },
  {
    img: "../../assets/atomic-habit.png",
    title: "Atomic Habits",
    price: 200000,
  }
];

const cartContainer = document.getElementById("item-container");
const sortSelect = document.getElementById("sort");

function renderBook() {
  cartContainer.innerHTML = "";

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <p>${item.title}</p>
      <p>${item.price.toLocaleString()} VND</p>
      <img src="../../assets/delete.png" class="delete" alt="delete">
    `;

    cartContainer.appendChild(div);
  });
}

renderBook();

// remove item 
cartContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const itemDiv = e.target.closest(".cart-item");
    const index = Array.from(cartContainer.children).indexOf(itemDiv);

    items.splice(index, 1); // remove from array
    
    renderBook(); 
  }
});

function sortItem() {
    if (sortSelect.value === 'az') {
        items.sort((a, b) => a.title.localeCompare(b.title))
    }
    if (sortSelect.value === 'za') {
        items.sort((a, b) => b.title.localeCompare(a.title))
    }
    if (sortSelect.value === 'priceAsc') {
        items.sort((a, b) => a.price - b.price)
    }
    if (sortSelect.value === 'priceDesc') {
        items.sort((a, b) => b.price - a.price)
    }

    renderBook()
}

sortSelect.addEventListener('change', sortItem)




