const asyncHandler = require('../../shared/utils/asyncHandler')
const sendResponse = require('../../shared/utils/sendResponse')
const AppError = require('../../shared/utils/AppError')
const userValidation = require('./user.validation')
const userService = require('./user.service')

const getUserById = asyncHandler(async (req, res) => {

    const userId = userValidation.validateUserId(
        req.params.userId
    )

    const user = await userService.getUserById(userId)

    if (!user) {
        throw new AppError('User not found', 404)
    }

    return sendResponse(
        res,
        200,
        'User fetched successfully',
        {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isEmailVerified: user.isEmailVerified
        }
    )
})