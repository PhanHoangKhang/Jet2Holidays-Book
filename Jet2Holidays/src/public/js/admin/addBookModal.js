const addBtn = document.getElementById("add-book-btn");
const modalBook = document.getElementById("addBookModal");
const closeBookModal = document.getElementById("closeBookModal");
const form = document.getElementById("addBookForm");
const itemContainer = document.getElementById("item-container");

// Open modal
addBtn.addEventListener("click", () => {
    modalBook.style.display = "flex";
});

// Close modal
closeBookModal.addEventListener("click", () => {
    modalBook.style.display = "none";
});

// Close when clicking outside modal
window.addEventListener("click", (e) => {
    if (e.target === modalBook) {
        modalBook.style.display = "none";
    }
});