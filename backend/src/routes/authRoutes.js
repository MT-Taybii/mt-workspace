const express = require('express')
const router = express.Router()

const {
    registerUser,
    verifyEmail, 
    resendVerificationEmail
} = require('../controllers/authController')

const {
    registerLimiter,
    resendVerificationLimiter,
    verifyEmailLimiter
} = require('../middleware/rateLimiters')

router.post('/register', registerLimiter, registerUser)

router.get('/verify-email/:token', verifyEmailLimiter, verifyEmail)

router.post('/resend-verification', resendVerificationLimiter, resendVerificationEmail)



module.exports = router