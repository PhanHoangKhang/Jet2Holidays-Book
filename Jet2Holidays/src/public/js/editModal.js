const editBtn = document.getElementById("edit-info-btn");
const editModal = document.getElementById("edit-modal");
const cancelEdit = document.getElementById("cancel-edit");

if (editBtn && editModal) {
    editBtn.addEventListener("click", () => {
        editModal.style.display = "flex";
    });

    cancelEdit.addEventListener("click", () => {
        editModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === editModal) editModal.style.display = "none";
    });
}