// /js/shopping.js
document.addEventListener("DOMContentLoaded", () => {
    const sortSelect = document.getElementById("sort");
    const priceFilters = document.querySelectorAll(".filter");
    const ratingFilters = document.querySelectorAll(".filter-rate");
    const categoryFilters = document.querySelectorAll(".filter-category");
    const container = document.getElementById("productDisplay");
    const productNodes = Array.from(document.querySelectorAll(".card")); 
    const noResults = document.getElementById("no-results");
    const pagination = document.getElementById("pagination");

    const ITEMS_PER_PAGE = 6;
    let currentPage = 1;
    
    let cards = productNodes.slice();

    function sortCards() {
        const type = sortSelect.value;

        cards.sort((a, b) => {
            if (type === "az") {
                const tA = a.querySelector(".card-title").innerText.trim().toLowerCase();
                const tB = b.querySelector(".card-title").innerText.trim().toLowerCase();
                return tA.localeCompare(tB);
            } else if (type === "za") {
                const tA = a.querySelector(".card-title").innerText.trim().toLowerCase();
                const tB = b.querySelector(".card-title").innerText.trim().toLowerCase();
                return tB.localeCompare(tA);
            } else if (type === "priceAsc") {
                const pA = parseInt(a.dataset.price || a.getAttribute('data-price') || 0, 10);
                const pB = parseInt(b.dataset.price || b.getAttribute('data-price') || 0, 10);
                return pA - pB;
            } else if (type === "priceDesc") {
                const pA = parseInt(a.dataset.price || a.getAttribute('data-price') || 0, 10);
                const pB = parseInt(b.dataset.price || b.getAttribute('data-price') || 0, 10);
                return pB - pA;
            } else if (type === 'ratingAsc') {
                const rA = parseFloat(a.dataset.rating || a.getAttribute('data-rating') || 0, 10)
                const rB = parseFloat(b.dataset.rating || b.getAttribute('data-rating') || 0, 10)
                return rA - rB
            } else if (type === 'ratingDesc') {
                const rA = parseFloat(a.dataset.rating || a.getAttribute('data-rating') || 0, 10)
                const rB = parseFloat(b.dataset.rating || b.getAttribute('data-rating') || 0, 10)
                return rB - rA
            }

            return 0;
        });

        cards.forEach(card => container.appendChild(card));
        // After sorting, reset to first page and re-run filters & pagination
        currentPage = 1;
        applyFilters(); 
    }

    sortSelect.addEventListener('change', sortCards);

    [...priceFilters, ...ratingFilters, ...categoryFilters].forEach(filter => {
        filter.addEventListener("change", () => {
            currentPage = 1;
            applyFilters();
        });
    });

    function applyFilters() {
        let visibleProducts = [];

        const selectedPrice = [...priceFilters].filter(f => f.checked).map(f => f.value);
        const selectedRating = [...ratingFilters].filter(f => f.checked).map(f => f.value);
        const selectedCategory = [...categoryFilters].filter(f => f.checked).map(f => f.value);

        cards.forEach(product => {
            const price = parseInt(product.dataset.price || product.getAttribute('data-price') || 0, 10);
            const rating = parseFloat(product.dataset.rating || product.getAttribute('data-rating') || 0);
            const category = product.dataset.category || product.getAttribute('data-category') || '';

            let show = true;
           
            if (selectedPrice.length > 0) {
                show = selectedPrice.some(range => {
                    const [min, max] = range.split("-").map(Number);
                    return price >= min && price <= max;
                });
            }
           
            if (show && selectedRating.length > 0) {
                show = selectedRating.some(range => {
                    const [min, max] = range.split("-").map(Number);
                    return rating >= min && rating <= max;
                });
            }
          
            if (show && selectedCategory.length > 0) {
                show = selectedCategory.includes(category);
            }
            if (show) visibleProducts.push(product);
            // hide everything now, will show after pagination
            product.style.display = "none";
        });

        // Show no results message
        noResults.style.display = visibleProducts.length === 0 ? "block" : "none";

        renderPagination(visibleProducts);
    }

    function renderPagination(visibleProducts) {
        const totalPages = Math.ceil(visibleProducts.length / ITEMS_PER_PAGE) || 1;

        // Prevent page overflow after filtering
        if (currentPage > totalPages) currentPage = totalPages;
         //  hide all products before rendering the next page
        visibleProducts.forEach(p => (p.style.display = "none"));

        // Show only items of current page
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;

        visibleProducts.slice(start, end).forEach(product => {
            product.style.display = "flex"; 
        });

        // Render pagination buttons
        pagination.innerHTML = "";
        if (totalPages <= 1) return;

        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement("button");
            btn.innerText = i;
            btn.className = "page-btn" + (i === currentPage ? " active" : "");

            btn.addEventListener("click", () => {
                currentPage = i;
                renderPagination(visibleProducts);
                // ensure window scroll to top of product list if you want:
            });

            pagination.appendChild(btn);
        }
    }
    
    cards = Array.from(document.querySelectorAll(".card"));
    applyFilters(); // initial load
});
