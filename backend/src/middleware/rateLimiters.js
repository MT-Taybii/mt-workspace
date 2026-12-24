const { rateLimit } = require('express-rate-limit')

const registerLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: 'Too many registration attempts. Please try again later.',
        data: null
    }
})

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: 'Too many login attempts. Please try again later.',
        data: null
    }
})

const resendVerificationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 3,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: 'Too many verification email requests. Please try again later.',
        data: null
    }
})
const verifyEmailLimiter = rateLimit({
windowMs: 15 * 60 * 1000,
limit: 10,
standardHeaders: true,
legacyHeaders: false,
message: {
    success: false,
    statusCode: 429,
    message: 'Too many email verification attempts. Please try again later.',
    data: null
}
})

module.exports = {
    registerLimiter,
    loginLimiter,
    resendVerificationLimiter,
    verifyEmailLimiter
}