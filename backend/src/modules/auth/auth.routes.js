const express = require('express')


const {
    registerUser,
    loginUser,
    resendVerificationEmail,
    verifyEmail,
    refreshAccessToken,
    logoutUser,
    getMe,
    verifyEmailOtp
} = require('./auth.controller')

const {
    registerLimiter,
    loginLimiter,
    resendVerificationIpLimiter,
    resendVerificationEmailLimiter,
    verifyEmailLimiter
} = require('../../middleware/rateLimiters')

const authenticate = require('../../middleware/authenticate')

const router = express.Router()

router.post('/register', registerLimiter, registerUser)

router.post('/login', loginLimiter, loginUser)

router.post(
    '/resend-verification',
    resendVerificationIpLimiter,
    resendVerificationEmailLimiter,
    resendVerificationEmail
)

router.post('/refresh', refreshAccessToken)

router.post('/logout', logoutUser)

router.post(
    '/verify-email-otp',
    verifyEmailLimiter,
    verifyEmailOtp
)

router.get('/me', authenticate, getMe)

router.get(
    '/verify-email/:token',
    verifyEmailLimiter,
    verifyEmail
)

module.exports = router