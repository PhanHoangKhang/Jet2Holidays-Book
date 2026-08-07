import express from 'express'
import {
  logOut,
  signIn,
  signUp,
  updateAccount,
  uploadAvatar,
  showResetPassword,
  forgotPassword,
  verifyResetCode,
  resendResetCode,
  resetPassword,
  deleteAccount
} from '../controllers/authController.js'
import {upload, avatarUpload } from '../middleware/upload.js'
import { loginLimiter, passwordResetLimiter, signupLimiter } from '../middleware/rateLimiter.js'
import { signupValidation, loginValidation, updateAccountValidation } from '../middleware/validation.js'
import passport from 'passport'

const authRouter = express.Router()

authRouter.get('/login', (req, res) => {
    // Store returnTo URL from query parameter or referer
    if (req.session.user) {
        return res.redirect('/')
    }

    if (req.query.returnTo) {
        req.session.returnTo = req.query.returnTo;
    } else if (req.headers.referer && !req.headers.referer.includes('/auth/')) {
        req.session.returnTo = req.headers.referer;
    }
    
    res.render('auth/signIn', {error: null})
})

authRouter.get('/signup', (req, res) => {
    if (req.session.user) {
        return res.redirect('/')
    }
    
    res.render('auth/signUp', {error: null})
})

authRouter.get('/reset-password', showResetPassword)
authRouter.get('/resend-code', resendResetCode)

authRouter.get('/account', (req, res) => {
    if (!req.session.user) {
        return res.redirect("/auth/login");
    }

    if (req.session.user.role !== 'user') {
        return res.redirect('/admin/account')
    }

    res.render('auth/account', {user: req.session.user})
})

authRouter.get('/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
)

authRouter.get("/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/auth/login",
  }),
  (req, res) => {
    req.session.user = req.user;
    res.redirect("/");
  }
);

authRouter.post('/login', loginLimiter, signIn) // No password validation on login - only on signup
authRouter.post('/signup', signupLimiter, signupValidation, signUp)
authRouter.get('/logout', logOut)
authRouter.post('/account/update', updateAccountValidation, updateAccount)
authRouter.post('/avatar', avatarUpload.single('avatar'), uploadAvatar)
authRouter.post('/forgot-password', passwordResetLimiter, forgotPassword)
authRouter.post('/verify-code', passwordResetLimiter, verifyResetCode)
authRouter.post('/reset-password', passwordResetLimiter, resetPassword)
authRouter.delete('/delete-account', deleteAccount)

export default authRouter
