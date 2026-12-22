
const AppError = require('../AppError')
const validator = require('validator')

const validateEmail = (email) => {
    if (!email) {
        throw new AppError('Email is required', 400)
    }

    if (typeof email !== 'string') {
        throw new AppError('Email must be a string', 400)
    }

    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedEmail) {
        throw new AppError('Email cannot be empty', 400)
    }

    if (!validator.isEmail(normalizedEmail)) {
        throw new AppError('Please provide a valid email address', 400)
    }

    return normalizedEmail
}

module.exports = { validateEmail }