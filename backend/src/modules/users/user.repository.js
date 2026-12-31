const User = require('./models/user.model')

class UserRepository {

    async findById(userId) {
        return await User.findById(userId).select('-password')
    }

    async findByEmail(email) {
        return await User.findOne({ email })
    }

    async findAllUsers(filter = {}, options = {}) {
        const {
            page = 1,
            limit = 10,
            sort = { createdAt: -1 }
        } = options

        const skip = (page - 1) * limit

        return await User.find(filter)
            .select('-password')
            .sort(sort)
            .skip(skip)
            .limit(limit)
    }

    async countUsers(filter = {}) {
        return await User.countDocuments(filter)


    }

    async updateUserById(userId, updateData) {
        return await User.findByIdAndUpdate(
            userId,
            {
                $set: updateData
            },
            {
                new: true,
                runValidators: true
            }
        ).select('-password')
    }

    async deleteUserById(userId) {
        return await User.findByIdAndUpdate(
            userId,
            {
                $set: {
                    isActive: false
                }
            },
            {
                new: true
            }
        ).select('-password')
    }
}

module.exports = new UserRepository()