// Middleware to check if user is authenticated
export const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        // Store the current URL to redirect back after login
        req.session.returnTo = req.originalUrl;
        return res.redirect('/auth/login');
    }
    next();
};

// Middleware for API routes (returns JSON instead of redirect)
export const requireAuthAPI = (req, res, next) => {
    if (!req.session.user) {
        // Store the referrer URL for potential return after login
        if (req.headers.referer) {
            req.session.returnTo = req.headers.referer;
        }
        return res.status(401).json({ error: 'Authentication required' });
    }
    next();
};
