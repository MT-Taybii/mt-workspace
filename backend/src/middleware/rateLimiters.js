const { rateLimit, ipKeyGenerator } = require('express-rate-limit')

const registerLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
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

const resendVerificationIpLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: 'Too many verification attempts from this network. Please try again later.',
        data: null
    }
})

const resendVerificationEmailLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 7,
    keyGenerator: (req) => {
        const email = req.body?.email

        if (typeof email === 'string' && email.trim()) {
            return `email:${email.trim().toLowerCase()}`
        }

        return `ip:${ipKeyGenerator(req.ip)}`
    },
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: 'Too many verification requests for this email. Please try again later.',
        data: null
    }
})

const verifyEmailOtpLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: 'Too many OTP verification attempts. Please try again later.',
        data: null
    }
})

const verifyEmailLinkLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: 'Too many email verification link attempts. Please try again later.',
        data: null
    }
})


module.exports = {
    registerLimiter,
    loginLimiter,
    resendVerificationIpLimiter,
    resendVerificationEmailLimiter,
    verifyEmailOtpLimiter,
    verifyEmailLinkLimiter
}