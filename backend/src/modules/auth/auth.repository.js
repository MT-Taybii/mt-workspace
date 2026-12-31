const { EMAIL_OTP_MAX_ATTEMPTS } = require('./auth.constants')
const User = require('../users/models/user.model')

class AuthRepository {
    async createUser(userData) {
        return await User.create(userData)
    }

    async findByEmail(email) {
        return await User.findOne({ email })
    }


    async findByEmailWithOtp(email) {
        return await User.findOne({ email }).select(
            '+emailVerificationOtp +emailVerificationOtpExpires ' +
            '+emailVerificationOtpAttempts'
        )
    }

    async incrementOtpAttempts(userId, hashedOtp) {
        return await User.findOneAndUpdate(
            {
                _id: userId,
                emailVerificationOtp: hashedOtp,
                emailVerificationOtpExpires: { $gt: Date.now() },
                emailVerificationOtpAttempts: { 
                    $lt: EMAIL_OTP_MAX_ATTEMPTS 
                }
            },
            {
                $inc: {
                    emailVerificationOtpAttempts: 1
                }
            },
            {
                returnDocument: 'after'
            }
        )
    }

    async verifyUserEmailByOtp(userId, hashedOtp) {
        return await User.findOneAndUpdate(
            {
                _id: userId,
                emailVerificationOtp: hashedOtp,
                emailVerificationOtpExpires: { $gt: Date.now() },
                emailVerificationOtpAttempts: { $lt: EMAIL_OTP_MAX_ATTEMPTS },
                isEmailVerified: false
            },
            {
                $set: {
                    isEmailVerified: true
                },
                $unset: {
                    emailVerificationToken: 1,
                    emailVerificationExpires: 1,
                    emailVerificationOtp: 1,
                    emailVerificationOtpExpires: 1,
                    emailVerificationOtpAttempts: 1
                }
            },
            {
                returnDocument: 'after'
            }
        )
    }

    async findByEmailWithVerification(email) {
        return await User.findOne({ email }).select(
            '+emailVerificationToken +emailVerificationExpires ' +
            '+emailVerificationOtp +emailVerificationOtpExpires ' +
            '+emailVerificationOtpAttempts'
        )
    }

    async findById(userId) {
        return await User.findById(userId)
    }

    async findByEmailWithPassword(email) {
        return await User.findOne({ email }).select('+password')
    }

    async findByVerificationToken(hashedToken) {
        return await User.findOne({
            emailVerificationToken: hashedToken,
            emailVerificationExpires: { $gt: Date.now() }
        }).select(
            '+emailVerificationToken +emailVerificationExpires ' +
            '+emailVerificationOtp +emailVerificationOtpExpires ' +
            '+emailVerificationOtpAttempts'
        )
    }

    async saveRefreshToken(userId, hashedToken, expiresAt) {
        return await User.findByIdAndUpdate(
            userId,
            {
                refreshToken: hashedToken,
                refreshTokenExpires: expiresAt
            },
            { returnDocument: 'after' }
        )
    }

    async findByRefreshToken(hashedToken) {
        return await User.findOne({
            refreshToken: hashedToken,
            refreshTokenExpires: { $gt: Date.now() }
        })
    }

    async revokeRefreshToken(hashedToken) {
        return await User.findOneAndUpdate(
            { refreshToken: hashedToken },
            {
                $unset: {
                    refreshToken: 1,
                    refreshTokenExpires: 1
                }
            },
            { returnDocument: 'after' }
        )
    }

    async updateUser(user) {
        return await user.save()
    }

    async deleteUserById(userId) {
        return await User.findByIdAndDelete(userId)
    }
}

module.exports = new AuthRepository