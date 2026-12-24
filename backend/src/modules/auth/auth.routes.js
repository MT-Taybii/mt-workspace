const express = require('express')

const {
    registerUser,
    loginUser,
    resendVerificationEmail,
    verifyEmail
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

router.get(
    '/verify-email/:token',
    verifyEmailLimiter,
    verifyEmail
)

module.exports = router