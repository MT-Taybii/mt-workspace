const AppError = require('../../shared/utils/AppError')

class UserValidation {

    validateUserId(userId) {
        if(!userId || typeof userId !== 'string') {
            throw new AppError('Valid user ID is required', 400)
        }

        return userId.trim()
    }

    validatePagination(query = {}) {
        const page = Number(query.page) || 1
        const limit = Number(query.limit) || 10

        if (!Number.isInteger(page) || page < 1) {
            throw new AppError('Page must be a positive integer', 400)
        }

        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
            throw new AppError('Limit must be between 1 and 100', 400)
        }

        return { page, limit }
    }
}

module.exports = new UserValidation()