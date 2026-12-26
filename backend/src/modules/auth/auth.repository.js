const User = require('./user.model')

class AuthRepository {
    async createUser(userData) {
        return await User.create(userData)
    }

    async findByEmail(email) {
        return await User.findOne({ email })
    }

    async findByEmailWithPassword(email){
        return await User.findOne({ email }).select('+password')
    }

    async findByVerificationToken(hashedToken) {
        return await User.findOne({
            emailVerificationToken: hashedToken,
            emailVerificationExpires: { $gt: Date.now() }
        }).select('+emailVerificationToken +emailVerificationExpires')
    }

    async updateUser(user){
        return await user.save()
    }

    async deleteUserById(userId) {
        return await User.findByIdAndDelete(userId)
    }
}

module.exports = new AuthRepository