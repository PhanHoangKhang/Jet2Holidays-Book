// Community filter functionality
document.addEventListener('DOMContentLoaded', () => {
    const filterBtn = document.querySelector('.filter-btn');
    const topicFilter = document.getElementById('topicFilter');
    const sortFilter = document.getElementById('sortFilter');
    const myDiscussionsCheckbox = document.getElementById('myDiscussionsCheckbox');

    // Handle filter button click
    if (filterBtn && topicFilter && sortFilter) {
        filterBtn.addEventListener('click', () => {
            const selectedTopic = topicFilter.value;
            const selectedSort = sortFilter.value;
            const myDiscussions = myDiscussionsCheckbox?.checked || false;
            
            // Build URL with parameters
            let url = `/forum/discussion/${selectedTopic}?sort=${selectedSort}`;
            if (myDiscussions) {
                url += '&myDiscussions=true';
            }
            
            window.location.href = url;
        });
    }

    // Handle "My Discussions" checkbox change
    if (myDiscussionsCheckbox) {
        // Check URL params to set initial state
        const urlParams = new URLSearchParams(window.location.search);
        const isMyDiscussions = urlParams.get('myDiscussions') === 'true';
        myDiscussionsCheckbox.checked = isMyDiscussions;

        // Add change listener
        myDiscussionsCheckbox.addEventListener('change', () => {
            const currentUrl = new URL(window.location.href);
            const params = currentUrl.searchParams;
            
            if (myDiscussionsCheckbox.checked) {
                params.set('myDiscussions', 'true');
            } else {
                params.delete('myDiscussions');
            }
            
            // Redirect with updated parameters
            window.location.href = currentUrl.pathname + '?' + params.toString();
        });
    }
});
