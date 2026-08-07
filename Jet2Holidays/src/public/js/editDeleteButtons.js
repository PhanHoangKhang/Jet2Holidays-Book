// Add edit and delete buttons to posts owned by current user
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    if (!window.user) {
        return; // No user logged in, don't show edit/delete buttons
    }

    // Helper function to check if current user owns the post
    function isOwner(authorId) {
        return window.user && window.user.id && window.user.id.toString() === authorId;
    }

    // Function to add buttons to thread
    function addThreadButtons() {
        const threadHeader = document.querySelector('.thread-header');
        if (threadHeader) {
            const authorId = threadHeader.dataset.authorId;
            if (authorId && isOwner(authorId) && !threadHeader.querySelector('.edit-btn')) {
                const buttonGroup = document.createElement('div');
                buttonGroup.className = 'post-actions';
                buttonGroup.innerHTML = `
                    <button class="edit-btn" onclick="openEditThreadModal()">Edit</button>
                    <button class="delete-btn" onclick="deleteThread()">Delete</button>
                `;
                threadHeader.appendChild(buttonGroup);
            }
        }
    }

    // Function to add buttons to replies
    function addReplyButtons() {
        const replies = document.querySelectorAll('.reply');
        replies.forEach(reply => {
            const authorId = reply.dataset.authorId;
            if (authorId && isOwner(authorId)) {
                const replyHeader = reply.querySelector('.reply-header');
                if (replyHeader && !replyHeader.querySelector('.edit-btn-small')) {
                    const replyId = reply.dataset.replyId;
                    const buttonGroup = document.createElement('div');
                    buttonGroup.className = 'post-actions';
                    buttonGroup.innerHTML = `
                        <button class="edit-btn-small" onclick="openEditReplyModal('${replyId}')">Edit</button>
                        <button class="delete-btn-small" onclick="deleteReply('${replyId}')">Delete</button>
                    `;
                    replyHeader.appendChild(buttonGroup);
                }
            }
        });
    }

    // Function to add buttons to nested replies
    function addNestedReplyButtons() {
        const nestedReplies = document.querySelectorAll('.nested-reply');
        nestedReplies.forEach(nested => {
            const authorId = nested.dataset.authorId;
            if (authorId && isOwner(authorId)) {
                const nestedHeader = nested.querySelector('.nested-reply-header');
                if (nestedHeader && !nestedHeader.querySelector('.edit-btn-small')) {
                    const replyId = nested.closest('.reply').dataset.replyId;
                    const nestedId = nested.dataset.nestedId;
                    const buttonGroup = document.createElement('div');
                    buttonGroup.className = 'post-actions';
                    buttonGroup.innerHTML = `
                        <button class="edit-btn-small" onclick="openEditNestedReplyModal('${replyId}', '${nestedId}')">Edit</button>
                        <button class="delete-btn-small" onclick="deleteNestedReply('${replyId}', '${nestedId}')">Delete</button>
                    `;
                    nestedHeader.appendChild(buttonGroup);
                }
            }
        });
    }

    // Add buttons to all posts
    addThreadButtons();
    addReplyButtons();
    addNestedReplyButtons();
});

// Delete functions
let deleteCallback = null;
const deleteModal = document.getElementById("deleteConfirmModal");
const deleteMessage = document.getElementById("deleteMessage");
const cancelDeleteBtn = document.getElementById("cancelDelete");
const confirmDeleteBtn = document.getElementById("confirmDelete");

// Open delete modal
function openDeleteModal(message, callback) {
    deleteMessage.textContent = message;
    deleteCallback = callback;
    deleteModal.style.display = "flex";
}

// Cancel delete
if (cancelDeleteBtn) {
    cancelDeleteBtn.addEventListener("click", () => {
        deleteModal.style.display = "none";
        deleteCallback = null;
    });
}

// Confirm delete
if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener("click", () => {
        if (deleteCallback) {
            deleteCallback();
        }
        deleteModal.style.display = "none";
        deleteCallback = null;
    });
}

function deleteThread() {
    openDeleteModal('Are you sure you want to delete this thread? This action cannot be undone.', () => {
        const path = window.location.pathname;
        const parts = path.split('/');
        const communityId = parts[3];
        const threadId = parts[5];

        fetch(`/forum/discussion/${communityId}/thread/${threadId}`, {
            method: 'DELETE',
        })
        .then(response => {
            if (response.ok) {
                // Check if user came from my-discussions page
                const referrer = document.referrer;
                if (referrer.includes('/forum/my-discussions')) {
                    window.location.href = '/forum/my-discussions';
                } else {
                    window.location.href = `/forum/discussion/${communityId}`;
                }
            } else {
                alert('Failed to delete thread');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Failed to delete thread');
        });
    });
}

function deleteReply(replyId) {
    openDeleteModal('Are you sure you want to delete this reply?', () => {
        const path = window.location.pathname;
        const parts = path.split('/');
        const communityId = parts[3];
        const threadId = parts[5];

        fetch(`/forum/discussion/${communityId}/thread/${threadId}/reply/${replyId}`, {
            method: 'DELETE',
        })
        .then(response => {
            if (response.ok) {
                window.location.reload();
            } else {
                alert('Failed to delete reply');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Failed to delete reply');
        });
    });
}

function deleteNestedReply(replyId, nestedId) {
    openDeleteModal('Are you sure you want to delete this comment?', () => {
        const path = window.location.pathname;
        const parts = path.split('/');
        const communityId = parts[3];
        const threadId = parts[5];

        fetch(`/forum/discussion/${communityId}/thread/${threadId}/reply/${replyId}/nested/${nestedId}`, {
            method: 'DELETE',
        })
        .then(response => {
            if (response.ok) {
                window.location.reload();
            } else {
                alert('Failed to delete comment');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Failed to delete comment');
        });
    });
}
