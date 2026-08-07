const requireAdmin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/auth/login')
    }

    if (req.session.user.role !== 'admin') {
        return res.redirect('/errors/only-admin')
    }

    next();
}

const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        req.session.returnTo = req.originalUrl;
        return res.redirect(`/auth/login?returnTo=${encodeURIComponent(req.originalUrl)}`);
    }

    next();
}

const requireUser = (req, res, next) => {
    if (!req.session.user) {
        return next(); // allow guests
    }
    // If admin tries to access user pages
    if (req.session.user.role === 'admin') {
        return res.redirect('/admin');
    }

    next();
}

export {requireAdmin, requireAuth, requireUser}
