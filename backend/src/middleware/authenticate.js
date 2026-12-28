const authRepository = require('../modules/auth/auth.repository')
const { verifyAccessToken } = require('../shared/utils/jwt')
const AppError = require('../shared/utils/AppError')
const asyncHandler = require('../shared/utils/asyncHandler')

const authenticate = asyncHandler(async (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new AppError('Access token is required', 401)
    }

    const token = authHeader.split(' ')[1]

    let decoded

    try {
        decoded = verifyAccessToken(token)
    } catch (error) {
        throw new AppError('Invalid or expired access token', 401)
    }

    const user = await authRepository.findById(decoded.id)
    
    if (!user || !user.isActive) {
        throw new AppError('User not found or inactive', 401)
    }

    req.user = user

    next()
})

module.exports = authenticate