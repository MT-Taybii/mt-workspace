const express = require('express')
const {
    registersUser,
    loginUser,
    resendVerificationEmail,
    verifyEmail
} = require('./auth.controller')

const {
    registerLimiter,
    resendVerificationLimiter,
    verifyEmailLimiter
} = require('../../middleware/rateLimiters')

const router = express.Router()

router.post('/register', registerLimiter, registerUser)

router.post('login', loginUser, loginUser)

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