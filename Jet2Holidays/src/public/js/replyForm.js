// Reply Form Modal Handler
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('replyModal');
    const replyButtons = document.querySelectorAll('.thread-reply-btn');
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const form = document.getElementById('replyForm');

    // Open modal when thread reply button is clicked
    replyButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Check if user is logged in
            if (!window.user) {
                // Redirect to login with current URL as returnTo parameter
                const returnTo = encodeURIComponent(window.location.href);
                window.location.href = `/auth/login?returnTo=${returnTo}`;
                return;
            }
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            
            // Replace history state to prevent back button from showing modal
            history.replaceState({ modalOpen: true }, '');
        });
    });

    // Close modal function
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        if (form) {
            form.reset();
        }
        
        // Reset history state
        if (history.state && history.state.modalOpen) {
            history.replaceState(null, '');
        }
    }

    // Close modal on X button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close modal on Cancel button
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Image preview functionality
    const imageInput = document.getElementById('replyImage');
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                let preview = document.getElementById('replyImagePreview');
                if (!preview) {
                    preview = document.createElement('div');
                    preview.id = 'replyImagePreview';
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
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();

            const content = document.getElementById('replyContent').value;
            const imageFile = document.getElementById('replyImage').files[0];
            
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
                const response = await fetch(`/forum/discussion/${communityId}/thread/${threadId}/reply`, {
                    method: 'POST',
                    body: formData
                });
                
                if (response.redirected) {
                    // Server sent a redirect, follow it
                    closeModal();
                    window.location.href = response.url;
                } else if (response.ok) {
                    // Success without redirect
                    closeModal();
                    alert('Reply posted successfully!');
                    window.location.reload();
                } else {
                    const error = await response.json();
                    alert('Error: ' + (error.error || 'Could not create reply'));
                }
            } catch (error) {
                console.error('Error submitting reply:', error);
                alert('Error submitting reply. Please try again.');
            }
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
});
