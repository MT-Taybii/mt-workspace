const asyncHandler = require('../../shared/utils/asyncHandler')
const sendResponse = require('../../shared/utils/sendResponse')
const AppError = require('../../shared/utils/AppError')
const userValidation = require('./user.validation')
const userService = require('./user.service')

const getUserById = asyncHandler(async (req, res) => {

    const userId = userValidation.validateUserId(
        req.params.userId
    )

    if (
        req.user.role !== 'admin' &&
        req.user._id.toString() !== userId
    ) {
        throw new AppError(
            'You are not authorized to access this user',
            403
        )
    }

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

const getAllUsers = asyncHandler(async (req, res) => {

    const pagination = userValidation.validatePagination(
        req.query
    )

    const result = await userService.getAllUsers(
        {},
        pagination
    )

    const users = result.users.map(user => ({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt
    }))

    return sendResponse(
        res,
        200,
        'Users fetched successfully',
        {
            users,
            pagination: {
                page: pagination.page,
                limit: pagination.limit,
                totalUsers: result.totalUsers,
                totalPages: Math.ceil(
                    result.totalUsers / pagination.limit
                )
            }
        }
    )
})

const updateUser = asyncHandler(async (req, res) => {

    const userId = userValidation.validateUserId(
        req.params.userId
    )

    if (
        req.user.role !== 'admin' &&
        req.user._id.toString() !== userId
    ) {
        throw new AppError(
            'You are not authorized to update this user',
            403
        )
    }

    const updateData = userValidation.validateUpdateUserInput(
        req.body || {}
    )

    const updatedUser = await userService.updateUser(
        userId,
        updateData
    )

    if (!updatedUser) {
        throw new AppError('User not found', 404)
    }

    return sendResponse(
        res,
        200,
        'User updated successfully',
        {
            id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            isEmailVerified: updatedUser.isEmailVerified
        }
    )
})

const deleteUser = asyncHandler(async (req, res) => {

    const userId = userValidation.validateUserId(
        req.params.userId
    )

    const deletedUser = await userService.deleteUser(userId)

    if (!deletedUser) {
        throw new AppError('User not found', 404)
    }

    return sendResponse(
        res,
        200,
        'User deleted successfully',
        null
    )
})

module.exports = {
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser
}