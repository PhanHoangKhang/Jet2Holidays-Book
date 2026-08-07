// This file is loaded after window.user is already injected by the EJS template
// This file provides utility functions for working with user data

// Ensure window.user is available
if (typeof window.user === 'undefined') {
    console.warn('window.user is not defined. User data should be injected by the server.');
    window.user = null;
}

// Export user data to make it accessible across scripts
window.getUserData = function() {
    return window.user;
};

window.isLoggedIn = function() {
    return window.user !== null;
};

window.getUserId = function() {
    return window.user ? (window.user.id || window.user._id) : null;
};
