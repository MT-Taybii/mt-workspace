const crypto = require('crypto')
const AppError = require('../../shared/utils/AppError')
const authRepository = require('./auth.repository')
const { generateAccessToken } = require('../../config/jwt')
const { sendEmail } = require('../../shared/utils/email/emailService')
const verificationEmail = require('../../shared/utils/email/templates/verificationEmail')


class AuthService {
    async register({ name, email, password }) {
        const existingUser = await authRepository.findByEmail(email)

        if (existingUser) {
            throw new AppError('Email is already registered', 409)
        }

        const verificationToken = crypto.randomBytes(32).toString('hex')
        const hashedToken = crypto
            .createHash('sha256')
            .update(verificationToken)
            .digest('hex')

        const verificationExpires = Date.now() + 10 * 60 * 1000

        const user = await authRepository.createUser({
            name,
            email,
            password,
            emailVerificationToken: hashedToken,
            emailVerificationExpires: verificationExpires
        })

        const verificationUrl =
            `${process.env.API_BASE_URL}/api/auth/verify-email/${verificationToken}`

        const html = verificationEmail(name, verificationUrl)

        try {
            await sendEmail({
                email,
                subject: 'Verify Your MT Workspace Account',
                html
            })
        } catch (error) {
            await authRepository.deleteUserById(user._id)
            throw error
        }
        
        return {
            id: user._id,
            name: user.name,
            email: user.email
        }
    }

    async resendVerificationEmail(email) {
        const user = await authRepository.findByEmail(email)

        if (!user || user.isEmailVerified) {
            return
        }

        const verificationToken = crypto.randomBytes(32).toString('hex')

        const hashedToken = crypto
            .createHash('sha256')
            .update(verificationToken)
            .digest('hex')

        const verificationUrl =
            `${process.env.API_BASE_URL}/api/auth/verify-email/${verificationToken}`

        const html = verificationEmail(user.name, verificationUrl)

        await sendEmail({
            email,
            subject: 'Verify Your MT Workspace Account',
            html
        })

        user.emailVerificationToken = hashedToken
        user.emailVerificationExpires = Date.now() + 10 * 60 * 1000

        await authRepository.updateUser(user)
    }

    async verifyEmail(token) {
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex')

        const user = await authRepository.findByVerificationToken(hashedToken)

        if (!user) {
            throw new AppError('Invalid or expired verification link', 400)
        }

        user.isEmailVerified = true
        user.emailVerificationToken = undefined
        user.emailVerificationExpires = undefined

        await authRepository.updateUser(user)

        return {
            email: user.email,
            isEmailVerified: user.isEmailVerified
        }
    }

    async login({ email, password }) {
        const user = await authRepository.findByEmailWithPassword(email)

        if (!user || !(await user.comparePassword(password))) {
            throw new AppError('Invalid email or password', 401)
        }

        if (!user.isActive) {
            throw new AppError('Your account is inactive', 403)
        }

        if (!user.isEmailVerified) {
            throw new AppError('Please verify your email before logging in', 403)
        }

        const accessToken = generateAccessToken(user._id)

        return {
            accessToken,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }
    }
}

module.exports = new AuthService()