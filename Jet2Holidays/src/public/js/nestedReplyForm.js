document.addEventListener('DOMContentLoaded', function() {
    // Get all nested reply buttons in the comments section
    const replyButtons = document.querySelectorAll('.nested-reply-btn');
    
    // Create nested reply modal if it doesn't exist
    let nestedReplyModal = document.getElementById('nestedReplyModal');
    if (!nestedReplyModal) {
        // Create modal HTML
        const modalHTML = `
            <div id="nestedReplyModal" class="modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Reply to Comment</h2>
                        <span class="close-modal" id="closeNestedReply">&times;</span>
                    </div>
                    <form id="nestedReplyForm" class="reply-form">
                        <input type="hidden" id="nestedReplyId">
                        <div class="form-group">
                            <label for="nestedReplyContent">Your Reply</label>
                            <textarea id="nestedReplyContent" name="content" rows="4" placeholder="Write your reply..." required></textarea>
                        </div>
                        <div class="form-group">
                            <label for="nestedReplyImage">Attach Image (Optional)</label>
                            <input type="file" id="nestedReplyImage" name="image" accept="image/*">
                        </div>
                        <div class="form-actions">
                            <button type="button" class="cancel-btn" id="cancelNestedReply">Cancel</button>
                            <button type="submit" class="submit-btn">Post Reply</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        nestedReplyModal = document.getElementById('nestedReplyModal');
    }

    const closeBtn = document.getElementById('closeNestedReply');
    const cancelBtn = document.getElementById('cancelNestedReply');
    const nestedReplyForm = document.getElementById('nestedReplyForm');

    // Function to open modal
    function openNestedReplyModal(replyId) {
        nestedReplyModal.classList.add('show');
        document.getElementById('nestedReplyId').value = replyId;
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Replace history state to prevent back button from showing modal
        history.replaceState({ modalOpen: true }, '');
    }

    // Function to close modal
    function closeNestedReplyModal() {
        nestedReplyModal.classList.remove('show');
        nestedReplyForm.reset();
        document.body.style.overflow = 'auto';
        
        // Reset history state
        if (history.state && history.state.modalOpen) {
            history.replaceState(null, '');
        }
        
        // Reset history state
        if (history.state && history.state.modalOpen) {
            history.replaceState(null, '');
        }
    }

    // Add click handlers to all reply buttons
    replyButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Check if user is logged in
            if (!window.user) {
                // Redirect to login with current URL as returnTo parameter
                const returnTo = encodeURIComponent(window.location.href);
                window.location.href = `/auth/login?returnTo=${returnTo}`;
                return;
            }
            
            // Find the reply ID from the parent reply container
            const replyContainer = button.closest('.comment');
            const replyId = replyContainer.dataset.replyId;
            
            if (replyId) {
                openNestedReplyModal(replyId);
            }
        });
    });

    // Close modal on X click
    if (closeBtn) {
        closeBtn.addEventListener('click', closeNestedReplyModal);
    }

    // Close modal on Cancel button
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeNestedReplyModal);
    }

    // Close modal on outside click
    window.addEventListener('click', function(event) {
        if (event.target === nestedReplyModal) {
            closeNestedReplyModal();
        }
    });

    // Image preview functionality
    const imageInput = document.getElementById('nestedReplyImage');
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                let preview = document.getElementById('nestedReplyImagePreview');
                if (!preview) {
                    preview = document.createElement('div');
                    preview.id = 'nestedReplyImagePreview';
                    preview.style.marginTop = '10px';
                    imageInput.parentNode.appendChild(preview);
                }
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.innerHTML = `
                        <img src="${e.target.result}" style="max-width: 200px; max-height: 200px; border-radius: 8px; display: block;">
                        <p style="margin-top: 5px; font-size: 14px;">${file.name}</p>
                    `;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Handle form submission
    if (nestedReplyForm) {
        nestedReplyForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const content = document.getElementById('nestedReplyContent').value;
            const replyId = document.getElementById('nestedReplyId').value;
            const imageFile = document.getElementById('nestedReplyImage').files[0];

            // Get current community ID and thread ID from URL
            const currentPath = window.location.pathname;
            const pathMatch = currentPath.match(/\/forum\/discussion\/([^\/]+)\/thread\/([a-f0-9]{24}|\d+)/);

            if (!pathMatch) {
                alert('Could not determine thread information');
                return;
            }

            const communityId = pathMatch[1];
            const threadId = pathMatch[2];

            // Prepare form data with file upload support
            const formData = new FormData();
            formData.append('content', content);
            if (imageFile) {
                formData.append('image', imageFile);
            }

            try {
                const response = await fetch(`/forum/discussion/${communityId}/thread/${threadId}/reply/${replyId}/nested`, {
                    method: 'POST',
                    body: formData
                });

                if (response.redirected) {
                    // Server sent a redirect, follow it
                    closeNestedReplyModal();
                    window.location.href = response.url;
                } else if (response.ok) {
                    // Success without redirect
                    closeNestedReplyModal();
                    window.location.reload();
                } else {
                    const error = await response.json();
                    alert('Error: ' + (error.error || 'Could not create nested reply'));
                }
            } catch (error) {
                console.error('Error submitting nested reply:', error);
                alert('Error submitting nested reply. Please try again.');
            }
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && nestedReplyModal.classList.contains('show')) {
            closeNestedReplyModal();
        }
    });
});
