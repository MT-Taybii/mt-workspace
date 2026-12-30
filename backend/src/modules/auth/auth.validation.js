const validator = require('validator')
const { parsePhoneNumberFromString } = require('libphonenumber-js/max')
const AppError = require('../../shared/utils/AppError')

class AuthValidation {
    validateEmail(email) {
        if (!email || typeof email !== 'string') {
            throw new AppError('Email is required', 400)
        }

        const normalizedEmail = email.trim().toLowerCase()

        if (!validator.isEmail(normalizedEmail)) {
            throw new AppError('Invalid email address', 400)
        }

        return normalizedEmail
    }

    validatePhoneNumber(phoneNumber) {
        if (!phoneNumber || typeof phoneNumber !== 'string') {
            throw new AppError('Phone number is required', 400)
        }

        const normalizedPhoneNumber = phoneNumber.trim()

        const parsedPhoneNumber =
            parsePhoneNumberFromString(normalizedPhoneNumber)

        if (!parsedPhoneNumber || !parsedPhoneNumber.isValid()) {
            throw new AppError('Invalid international phone number', 400)
        }
        return parsedPhoneNumber.number
    }

    validateRegisterInput({ name, email, phoneNumber, password }) {
        if (!name || !email || !phoneNumber || !password) {
            throw new AppError('All fields are required', 400)
        }

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof phoneNumber !== 'string' ||
            typeof password !== 'string'
        ) {
            throw new AppError('All fields must be strings', 400)
        }

        const normalizedName = name.trim()
        const normalizedEmail = this.validateEmail(email)
        const normalizedPhoneNumber = this.validatePhoneNumber(phoneNumber)
        const validatedPassword = this.validatePassword(password, true)

        if (!normalizedName) {
            throw new AppError('Name cannot be empty', 400)
        }

        return {
            name: normalizedName,
            email: normalizedEmail,
            phoneNumber: normalizedPhoneNumber,
            password: validatedPassword
        }
    }

    validateLoginInput({ email, password }) {
        if(!email || !password) {
            throw new AppError('Email and password are required', 400)
        }

        if (
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            throw new AppError(
                'Email and password must be strings',
                400
            )
        }

        const normalizedEmail = this.validateEmail(email)
        const validatedPassword = this.validatePassword(password)

        return {
            email: normalizedEmail,
            password: validatedPassword
        }
    }

    validatePassword(password, isRegistration = false) {
        if (!password || typeof password !== 'string'){
            throw new AppError('Password is required', 400)
        }

        if (isRegistration && password.length < 8){
            throw new AppError(
                'Password must be at least 8 characters long',
                400
            )
        }

        if (Buffer.byteLength(password, 'utf8') > 72) {
            throw new AppError(
                'Password cannot exceed 72 bytes',
                400
            )
        }
        return password
    }


    validateVerificationToken(token) {
        if (typeof token !== 'string' || !token) {
            throw new AppError('Verification token is required', 400)
        }

        if (!/^[a-f0-9]{64}$/i.test(token)) {
            throw new AppError('Invalid verification token', 400)
        }

        return token
    }
    validateEmailOtp({ email, otp }) {
        const normalizedEmail = this.validateEmail(email)

        if (typeof otp !== 'string' || !/^\d{6}$/.test(otp)) {
            throw new AppError('OTP must be exact 6 digits', 400)
        }

        return {
            email: normalizedEmail,
            otp
        }
    }
}

module.exports = new AuthValidation()