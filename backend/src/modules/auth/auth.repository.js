const User = require('./user.model')

class AuthRepository {
    async createUser(userData) {
        return await Useer.create(userData)
    }

    async findByEmail(email) {
        return await User.findOne({ email })
    }

    async findByEmailWithPassword(email){
        return await User.findOne({ email }).select('+password')
    }

    async updateUser(user){
        return await user.save()
    }
}

module.exports = new AuthRepository

