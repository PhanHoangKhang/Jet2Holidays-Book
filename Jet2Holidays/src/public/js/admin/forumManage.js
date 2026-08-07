// Tab switching functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Restore active tab from localStorage on page load
const savedTab = localStorage.getItem('forumManageActiveTab');
if (savedTab) {
    // Remove active class from all
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Activate saved tab
    const savedButton = document.querySelector(`.tab-btn[data-tab="${savedTab}"]`);
    const savedContent = document.getElementById(`${savedTab}-content`);
    if (savedButton && savedContent) {
        savedButton.classList.add('active');
        savedContent.classList.add('active');
    }
}

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.dataset.tab;
        
        // Save current tab to localStorage
        localStorage.setItem('forumManageActiveTab', targetTab);
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(`${targetTab}-content`).classList.add('active');
    });
});

// Modal elements
const adminActionModal = document.getElementById("adminAccountActionModal");
const modalTitle = document.getElementById("adminActionModalTitle");
const modalMessage = document.getElementById("adminActionModalMessage");
const cancelBtn = document.getElementById("cancelAdminActionBtn");
const confirmBtn = document.getElementById("confirmAdminActionBtn");

let pendingAction = null;

// Check if modal elements exist
if (!adminActionModal || !modalTitle || !modalMessage || !cancelBtn || !confirmBtn) {
    console.error('Modal elements not found:', {
        adminActionModal: !!adminActionModal,
        modalTitle: !!modalTitle,
        modalMessage: !!modalMessage,
        cancelBtn: !!cancelBtn,
        confirmBtn: !!confirmBtn
    });
}

// Function to open confirmation modal
function openConfirmationModal(title, message, callback) {
    if (!adminActionModal) {
        console.error('Modal not found, using confirm dialog');
        if (confirm(message)) {
            callback();
        }
        return;
    }
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    pendingAction = callback;
    adminActionModal.style.display = "flex";
    document.body.style.overflow = 'hidden';
}

// Function to close modal
function closeConfirmationModal() {
    if (!adminActionModal) return;
    adminActionModal.style.display = "none";
    pendingAction = null;
    document.body.style.overflow = 'auto';
}

// Cancel button handler
if (cancelBtn) {
    cancelBtn.addEventListener("click", closeConfirmationModal);
}

// Confirm button handler
if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
        if (pendingAction) {
            pendingAction();
        }
        closeConfirmationModal();
    });
}

// Close modal on outside click
window.addEventListener("click", (e) => {
    if (e.target === adminActionModal) {
        closeConfirmationModal();
    }
});

// Archive/Unarchive functionality
document.addEventListener('click', async (e) => {
    if (e.target.classList.contains('archive-btn') || e.target.classList.contains('unarchive-btn')) {
        e.preventDefault();
        const button = e.target;
        const id = button.dataset.id;
        const type = button.dataset.type;
        const isArchive = button.classList.contains('archive-btn');
        
        console.log('Archive button clicked:', { id, type, isArchive });
        
        const action = isArchive ? 'archive' : 'unarchive';
        const typeName = type === 'nested-reply' ? 'nested reply' : type;
        
        openConfirmationModal(
            `${isArchive ? 'Archive' : 'Unarchive'} ${typeName.charAt(0).toUpperCase() + typeName.slice(1)}`,
            `Are you sure you want to ${action} this ${typeName}?`,
            async () => {
                try {
                    console.log('Sending request to:', `/admin/forum/${action}/${type}/${id}`);
                    const response = await fetch(`/admin/forum/${action}/${type}/${id}`, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    });
                    
                    const result = await response.json();
                    console.log('Response:', result);
                    
                    if (result.success) {
                        // Save current tab before reload
                        const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
                        if (activeTab) {
                            localStorage.setItem('forumManageActiveTab', activeTab);
                        }
                        // Reload page to reflect changes
                        window.location.reload();
                    } else {
                        alert('Error: ' + result.message);
                    }
                } catch (error) {
                    console.error('Archive/Unarchive error:', error);
                    alert('Failed to ' + action + ' ' + typeName);
                }
            }
        );
    }
});

// Search functionality
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');

if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (!searchTerm) {
            // If empty, show all items
            document.querySelectorAll('.forum-item').forEach(item => {
                item.style.display = 'block';
            });
            return;
        }
        
        // Get active tab
        const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
        const activeContent = document.getElementById(`${activeTab}-content`);
        const items = activeContent.querySelectorAll('.forum-item');
        
        let foundCount = 0;
        
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                item.style.display = 'block';
                foundCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        // Show message if no results
        const existingNoResult = activeContent.querySelector('.no-results-message');
        if (existingNoResult) {
            existingNoResult.remove();
        }
        
        if (foundCount === 0) {
            const noResultMsg = document.createElement('p');
            noResultMsg.className = 'no-results-message no-data';
            noResultMsg.textContent = `No results found for "${searchInput.value}"`;
            activeContent.querySelector('.forum-list').appendChild(noResultMsg);
        }
    });
    
    // Clear search when switching tabs
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            searchInput.value = '';
            document.querySelectorAll('.forum-item').forEach(item => {
                item.style.display = 'block';
            });
            document.querySelectorAll('.no-results-message').forEach(msg => msg.remove());
        });
    });
}
