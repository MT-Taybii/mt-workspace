const express = require('express')
const router = express.Router()

const {
    registerUser,
    verifyEmail
} = require('../controllers/authController')

router.post('/register', registerUser)

router.get('/verify-email/:token', verifyEmail)

module.exports = router