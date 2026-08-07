const modal = document.getElementById("logoutmodal");
const closeModal = document.getElementById("closeModal");

// Select ALL logout buttons from ANY page
const logoutButtons = document.querySelectorAll("#add-modal-btn, .logout-link");

logoutButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
});

// Close modal
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});
