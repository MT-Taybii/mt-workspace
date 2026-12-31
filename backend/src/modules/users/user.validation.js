const AppError = require('../../shared/utils/AppError')
const mongoose = require('mongoose')

class UserValidation {

    validateUserId(userId) {
        if (
            typeof userId !== 'string' ||
            !mongoose.Types.ObjectId.isValid(userId.trim())
        ) {
            throw new AppError('Valid user ID is required', 400)
        }

        return userId.trim()
    }

    validatePagination(query = {}) {
        const page = query.page === undefined
            ? 1
            : Number(query.page)

        const limit = query.limit === undefined
            ? 10
            : Number(query.limit)

        if (!Number.isInteger(page) || page < 1) {
            throw new AppError(
                'Page must be a positive integer',
                400
            )
        }

        if (
            !Number.isInteger(limit) ||
            limit < 1 ||
            limit > 100
        ) {
            throw new AppError(
                'Limit must be between 1 and 100',
                400
            )
        }

        return { page, limit }
    }

    validateUpdateUserInput(data = {}) {
        if (
            !data ||
            typeof data !== 'object' ||
            Array.isArray(data)
        ) {
            throw new AppError('Invalid update data', 400)
        }

        const allowedFields = ['name', 'phoneNumber']

        const updateData = {}

        for (const field of Object.keys(data)) {
            if (!allowedFields.includes(field)) {
                throw new AppError(
                    `Updating ${field} is not allowed`,
                    400
                )
            }

            if (typeof data[field] !== 'string' || !data[field].trim()) {
                throw new AppError(
                    `${field} must be a valid non-empty string`,
                    400
                )
            }

            updateData[field] = data[field].trim()
        }

        if (Object.keys(updateData).length === 0) {
            throw new AppError('At least one field is required', 400)
        }

        return updateData
    }
}

module.exports = new UserValidation()