const crypto = require('crypto')
const AppError = require('../../shared/utils/AppError')
const authRepository = require('./auth.repository')

const {
    generateAccessToken,
    generateRefreshToken,
    hashRefreshToken
} = require('../../config/jwt')

const {
    REFRESH_TOKEN_EXPIRY_MS,
    EMAIL_OTP_EXPIRY_MS,
    EMAIL_OTP_MAX_ATTEMPTS
} = require('./auth.constants')

const { sendEmail } = require('../../shared/utils/email/emailService')
const verificationEmail = require('../../shared/utils/email/templates/verificationEmail')

class AuthService {
    generateEmailOtp() {
        return crypto.randomInt(0, 1000000)
            .toString()
            .padStart(6, '0')
    }

    hashEmailOtp(email, otp) {
        return crypto
            .createHmac('sha256', process.env.EMAIL_OTP_SECRET)
            .update(`${email}:${otp}`)
            .digest('hex')
    }
    async register({ name, email, phoneNumber, password }) {
        email = email.trim().toLowerCase()

        const existingUser = await authRepository.findByEmail(email)

        if (existingUser) {
            throw new AppError('Email is already registered', 409)
        }

        const verificationToken = crypto.randomBytes(32).toString('hex')
        const hashedToken = crypto
            .createHash('sha256')
            .update(verificationToken)
            .digest('hex')


        const otp = this.generateEmailOtp()
        const hashedOtp = this.hashEmailOtp(email, otp)

        const verificationExpires = new Date(Date.now() + 10 * 60 * 1000)

        let user

        try {
            user = await authRepository.createUser({
                name,
                email,
                phoneNumber,
                password,
                emailVerificationToken: hashedToken,
                emailVerificationExpires: verificationExpires,
                emailVerificationOtp: hashedOtp,
                emailVerificationOtpExpires: new Date(
                    Date.now() + EMAIL_OTP_EXPIRY_MS
                ),
                emailVerificationOtpAttempts: 0
            })

            const verificationUrl =
                `${process.env.API_BASE_URL}/api/auth/verify-email/${verificationToken}`

            const html = verificationEmail(name, verificationUrl, otp)

            await sendEmail({
                email,
                subject: 'Verify Your MT Workspace Account',
                html
            })
        } catch (error) {
            if (error.code === 11000) {
                throw new AppError('Email is already registered', 409)
            }

            if (user?._id) {
                try {
                    await authRepository.deleteUserById(user._id)
                } catch (cleanupError) {
                    console.error('Registration cleanup failed:', cleanupError)
                }
            }

            throw error
        }

        return {
            id: user._id,
            name: user.name,
            email: user.email
        }
    }

    async resendVerificationEmail(email) {
        email = email.trim().toLowerCase()
        
        const user = await authRepository.findByEmailWithVerification(email)

        if (!user || user.isEmailVerified || !user.isActive) {
            return
        }

        const previousToken = user.emailVerificationToken
        const previousExpiry = user.emailVerificationExpires
        const previousOtp = user.emailVerificationOtp
        const previousOtpExpiry = user.emailVerificationOtpExpires
        const previousOtpAttempts = user.emailVerificationOtpAttempts

        const verificationToken = crypto.randomBytes(32).toString('hex')

        const hashedToken = crypto
            .createHash('sha256')
            .update(verificationToken)
            .digest('hex')

        const otp = this.generateEmailOtp()
        const hashedOtp = this.hashEmailOtp(email, otp)

        const verificationUrl =
            `${process.env.API_BASE_URL}/api/auth/verify-email/${verificationToken}`

        const html = verificationEmail(user.name, verificationUrl, otp)

        user.emailVerificationToken = hashedToken
        user.emailVerificationExpires = new Date(Date.now() + 10 * 60 * 1000)

        user.emailVerificationOtp = hashedOtp
        user.emailVerificationOtpExpires = new Date(
            Date.now() + EMAIL_OTP_EXPIRY_MS
        )
        user.emailVerificationOtpAttempts = 0

        await authRepository.updateUser(user)

        try {
            await sendEmail({
                email,
                subject: 'Verify Your MT Workspace Account',
                html
            })
        } catch (error) {
            user.emailVerificationToken = previousToken
            user.emailVerificationExpires = previousExpiry

            user.emailVerificationOtp = previousOtp
            user.emailVerificationOtpExpires = previousOtpExpiry
            user.emailVerificationOtpAttempts = previousOtpAttempts

            try {
                await authRepository.updateUser(user)
            } catch (rollbackError) {
                console.error(
                    'Verification token rollback failed:',
                    rollbackError)
            }

            throw error
        }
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

        if (!user.isActive) {
            throw new AppError('Account is inactive', 403)
        }

        user.isEmailVerified = true
        user.emailVerificationToken = undefined
        user.emailVerificationExpires = undefined
        user.emailVerificationOtp = undefined
        user.emailVerificationOtpExpires = undefined
        user.emailVerificationOtpAttempts = undefined

        await authRepository.updateUser(user)

        return {
            email: user.email,
            isEmailVerified: user.isEmailVerified
        }
    }

    async verifyEmailOtp({ email, otp }) {
        email = email.trim().toLowerCase()

        const user = await authRepository.findByEmailWithOtp(email)

        if (!user) {
            throw new AppError('Invalid email or OTP', 400)
        }

        if (!user.isActive) {
            throw new AppError('Account is inactive', 403)
        }

        if (user.isEmailVerified) {
            throw new AppError('Email is already verified', 400)
        }

        if (!user.emailVerificationOtp || !user.emailVerificationOtpExpires) {
            throw new AppError('OTP is invalid or expired', 400)
        }

        if (user.emailVerificationOtpExpires <= new Date()) {
            throw new AppError('OTP has Expired', 400)
        }

        if (user.emailVerificationOtpAttempts >= EMAIL_OTP_MAX_ATTEMPTS) {
            throw new AppError('Maximum OTP attempts exceeded', 429)
        }

        const hashedOtp = this.hashEmailOtp(email, otp)

        if (hashedOtp !== user.emailVerificationOtp) {
            await authRepository.incrementOtpAttempts(
                user._id,
                user.emailVerificationOtp
            )

            throw new AppError('Invalid email or OTP', 400)

        }

        const verifiedUser = await authRepository.verifyUserEmailByOtp(
            user._id,
            hashedOtp
        )

        if (!verifiedUser) {
            throw new AppError('OTP is invalid, expired or already used', 400)
        }

        return {
            email: verifiedUser.email,
            isEmailVerified: verifiedUser.isEmailVerified
        }
    }

    async login({ email, password }) {
        email = email.trim().toLowerCase()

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

        const refreshToken = generateRefreshToken()

        const hashedRefreshToken = hashRefreshToken(refreshToken)

        const refreshTokenExpires = new Date(
            Date.now() + REFRESH_TOKEN_EXPIRY_MS
        )

        await authRepository.saveRefreshToken(
            user._id,
            hashedRefreshToken,
            refreshTokenExpires
        )

        return {
            accessToken,
            refreshToken,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }
    }

    async refreshAccessToken(refreshToken) {
        if (!refreshToken) {
            throw new AppError('Refresh token is required', 401)
        }

        const hashedToken = hashRefreshToken(refreshToken)

        const user = await authRepository.findByRefreshToken(
            hashedToken
        )

        if (!user) {
            throw new AppError('Invalid refresh token', 401)
        }

        if (!user.isActive || !user.isEmailVerified) {
            throw new AppError('Account is not allowed', 403)
        }

        const accessToken = generateAccessToken(user._id)

        const newRefreshToken = generateRefreshToken()

        const hashedRefreshToken = hashRefreshToken(newRefreshToken)

        const refreshTokenExpires = new Date(
            Date.now() + REFRESH_TOKEN_EXPIRY_MS
        )

        await authRepository.saveRefreshToken(
            user._id,
            hashedRefreshToken,
            refreshTokenExpires
        )

        return {
            accessToken,
            refreshToken: newRefreshToken
        }
    }

    async logout(refreshToken) {
        if (!refreshToken) {
            return
        }

        const hashedToken = hashRefreshToken(refreshToken)

        await authRepository.revokeRefreshToken(hashedToken)
    }
}

module.exports = new AuthService()