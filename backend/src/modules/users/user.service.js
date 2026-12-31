const userRepository = require("./user.repository")

class UserService {
    async getUserById(userId) {
        
        return await userRepository.findById(userId)
    }

    async getAllUsers(filter = {}, options ={}) {
        const users = await userRepository.findAllUsers(
            filter,
            options
        )

        const totalUsers = await userRepository.countUsers(filter)

        return {
            users,
            totalUsers
        }
    }

    async updateUser(userId, updateData) {
        return await userRepository.updateUserById(
        userId,
        updateData
        )
    }

    async deleteUser(userId) {
        return await userRepository.deleteUserById(userId)
    }
}

module.exports = new UserService()