const express = require('express')

const {
    registerUser,
    loginUser,
    resendVerificationEmail,
    verifyEmail,
    refreshAccessToken,
    logoutUser
} = require('./auth.controller')

const {
    registerLimiter,
    loginLimiter,
    resendVerificationLimiter,
    verifyEmailLimiter
} = require('../../middleware/rateLimiters')

const router = express.Router()

router.post('/register', registerLimiter, registerUser)

router.post('/login', loginLimiter, loginUser)

router.post(
    '/resend-verification',
    resendVerificationLimiter,
    resendVerificationEmail
)

router.post('/refresh', refreshAccessToken)

router.post('/logout', logoutUser)

router.get(
    '/verify-email/:token',
    verifyEmailLimiter,
    verifyEmail
)

module.exports = router