const express = require('express')
const router = express.Router()

const {
    registerUser,
    verifyEmail, 
    resendVerificationEmail
} = require('../controllers/authController')

router.post('/register', registerUser)

router.get('/verify-email/:token', verifyEmail)

router.post('/resend-verification', resendVerificationEmail)

module.exports = router