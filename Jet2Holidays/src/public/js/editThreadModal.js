// Edit Thread Modal functionality
function openEditThreadModal() {
    // Close any existing modals first
    closeEditThreadModal();
    
    // Get current thread data
    const title = document.querySelector('.thread-content h1').textContent;
    const content = document.querySelector('.thread-content .content').textContent.trim();
    const currentImage = document.querySelector('.thread-content .thread-image');

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal edit-modal';
    modal.id = 'editThreadModalInstance';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeEditThreadModal()">&times;</span>
            <h2>Edit Thread</h2>
            <form id="editThreadForm" enctype="multipart/form-data">
                <div class="form-group">
                    <label for="editTitle">Title</label>
                    <input type="text" id="editTitle" name="title" value="${title}" required>
                </div>
                <div class="form-group">
                    <label for="editContent">Content</label>
                    <textarea id="editContent" name="content" rows="6" required>${content}</textarea>
                </div>
                <div class="form-group">
                    <label for="editThreadImage">Change Image (Optional)</label>
                    <input type="file" id="editThreadImage" name="image" accept="image/*">
                    ${currentImage ? '<small>Leave empty to keep current image</small>' : '<small>Upload an image if desired</small>'}
                </div>
                <div class="form-actions">
                    <button type="button" class="cancel-btn" onclick="closeEditThreadModal()">Cancel</button>
                    <button type="submit" class="submit-btn">Save Changes</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    // Handle form submission
    document.getElementById('editThreadForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const path = window.location.pathname;
        const parts = path.split('/');
        const communityId = parts[3];
        const threadId = parts[5];

        const formData = new FormData();
        formData.append('title', document.getElementById('editTitle').value);
        formData.append('content', document.getElementById('editContent').value);
        
        const imageFile = document.getElementById('editThreadImage').files[0];
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const response = await fetch(`/forum/discussion/${communityId}/thread/${threadId}`, {
                method: 'PUT',
                body: formData
            });

            if (response.ok) {
                window.location.reload();
            } else {
                const errorData = await response.json();
                console.error('Update error:', errorData);
                alert(`Failed to update thread: ${errorData.details || errorData.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error:', error);
            alert(`Failed to update thread: ${error.message}`);
        }
    });

    // Show modal
    setTimeout(() => modal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeEditThreadModal() {
    // Remove ALL edit modals
    const modals = document.querySelectorAll('.modal.edit-modal');
    modals.forEach(modal => modal.remove());
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeEditThreadModal();
    }
});
