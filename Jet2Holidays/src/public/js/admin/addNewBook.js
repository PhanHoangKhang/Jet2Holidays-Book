document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById("addBookForm");
    const messageBox = document.getElementById("addBookMessage");

    if (!form) {
        console.error('Add book form not found!');
        return;
    }

    function showMessage(message, type = "success") {
        messageBox.textContent = message;
        messageBox.className = `modal-message ${type}`;
        messageBox.style.display = "block";
    }

    function clearMessage() {
        messageBox.textContent = "";
        messageBox.style.display = "none";
    }

    async function addBook() {
        clearMessage();

        const title = document.getElementById('book-title').value.trim();
        const author = document.getElementById('book-author').value.trim();
        const price = document.getElementById('book-price').value;
        const category = document.getElementById('book-category')?.value.trim() || '';
        const imageFile = document.getElementById('book-image').files[0];

        console.log('Form values:', { title, author, price, category, imageFile: imageFile?.name });

        // Validate fields
        if (!title || !author || !price) {
            showMessage('Please fill in all required fields (Title, Author, Price)', 'error');
            return;
        }

        if (!imageFile) {
            showMessage('Please select an image for the book', 'error');
            return;
        }

        // Create FormData
        const formData = new FormData();
        formData.append('title', title);
        formData.append('author', author);
        formData.append('price', price);
        formData.append('category', category);
        formData.append('image', imageFile);

        try {
            const response = await fetch('/admin/add-book', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                showMessage('Book added successfully!', 'success');

            } else {
                showMessage(result.message || 'Failed to add book', 'error');
            }
        } catch (error) {
            console.error('Add book error:', error);
            showMessage('Server error. Please try again.', 'error');
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        addBook();
    });
});
