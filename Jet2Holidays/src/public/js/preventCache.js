// Prevent browser cache - reload when navigating back
// This ensures users always see fresh data when using back/forward buttons

window.addEventListener('pageshow', function(event) {
    // event.persisted is true if page was loaded from bfcache (back-forward cache)
    // navigation.type === 2 means page was loaded via back/forward button
    if (event.persisted || (window.performance && window.performance.navigation.type === 2)) {
        // Page was loaded from cache, reload to get fresh data from server
        window.location.reload();
    }
});
