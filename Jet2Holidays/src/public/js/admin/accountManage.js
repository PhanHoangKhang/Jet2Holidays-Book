const container = document.getElementById("account-container");

// Modal elements
const adminActionModal = document.getElementById("adminAccountActionModal");
const modalTitle = document.getElementById("adminActionModalTitle");
const modalMessage = document.getElementById("adminActionModalMessage");
const cancelBtn = document.getElementById("cancelAdminActionBtn");
const confirmBtn = document.getElementById("confirmAdminActionBtn");

let pendingAction = null;

// Function to open confirmation modal
function openConfirmationModal(title, message, callback) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  pendingAction = callback;
  adminActionModal.style.display = "flex";
  document.body.style.overflow = 'hidden';
}

// Function to close modal
function closeConfirmationModal() {
  adminActionModal.style.display = "none";
  pendingAction = null;
  document.body.style.overflow = 'auto';
}

// Cancel button handler
cancelBtn.addEventListener("click", closeConfirmationModal);

// Confirm button handler
confirmBtn.addEventListener("click", () => {
  if (pendingAction) {
    pendingAction();
  }
  closeConfirmationModal();
});

// Close modal on outside click
window.addEventListener("click", (e) => {
  if (e.target === adminActionModal) {
    closeConfirmationModal();
  }
});

// RENDER UI FUNCTION
function renderAccounts() {
  if (!container) return;

  container.innerHTML = accounts
    .map(
      (acc) => `
        <div class="acc" data-email="${acc.email}">
            <a href="/admin/view-user-account/${acc._id}" class="acc-img">${acc.username.charAt(0).toUpperCase()}</a>
            <p class="acc-name">${acc.username}</p>
            <p class="acc-email">${acc.email}</p>

            <p class="acc-status ${
              acc.isActive === true ? "active" : "inactive"
            }">
                ${acc.isActive === true ? "Active" : "Inactive"}
            </p>

            <button 
                class="acc-btn ${
                  acc.isActive === true ? "btn-deactive" : "btn-active"
                }"
                data-email="${acc.email}">
                ${acc.isActive === true ? "Deactivate" : "Activate"}
            </button>

            <button class="acc-delete-btn" data-email="${
              acc.email
            }" title="Delete user">
                🗑️
            </button>
        </div>
    `
    )
    .join("");
}

// INITIAL RENDER
renderAccounts();

// EVENT LISTENER TO TOGGLE STATUS
container.addEventListener("click", async (e) => {
  // Handle activate/deactivate button
  if (e.target.classList.contains("acc-btn")) {
    const email = e.target.dataset.email;
    const user = accounts.find((a) => a.email === email);

    if (!user) return;

    const action = user.isActive ? "deactivate" : "activate";
    const actionTitle = user.isActive ? "Deactivate Account" : "Activate Account";
    const actionMessage = `Are you sure you want to ${action} the account for "${user.username}"?`;

    openConfirmationModal(actionTitle, actionMessage, async () => {
      try {
        const response = await fetch("/admin/toggle-user-status", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        });

        const result = await response.json();

        if (result.success) {
          // Update local data
          user.isActive = result.isActive;
          // Re-render UI
          renderAccounts();
        } else {
          alert("Error: " + result.message);
        }
      } catch (error) {
        console.error("Toggle status error:", error);
        alert("Failed to update user status");
      }
    });
  }

  // Handle delete button
  if (e.target.classList.contains("acc-delete-btn")) {
    const email = e.target.dataset.email;
    const user = accounts.find((a) => a.email === email);

    if (!user) return;

    openConfirmationModal(
      "Delete Account",
      `Are you sure you want to permanently delete the account for "${user.username}"? This action cannot be undone.`,
      async () => {
        try {
          const response = await fetch(
            `/admin/delete-user/${encodeURIComponent(email)}`,
            {
              method: "DELETE",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          const result = await response.json();

          if (result.success) {
            // Remove from local array
            const index = accounts.findIndex((a) => a.email === email);
            if (index > -1) {
              accounts.splice(index, 1);
            }
            // Re-render UI
            renderAccounts();
          } else {
            alert("Error: " + result.message);
          }
        } catch (error) {
          console.error("Delete user error:", error);
          alert("Failed to delete user");
        }
      }
    );
  }
});
