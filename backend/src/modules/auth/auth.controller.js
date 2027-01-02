const asyncHandler = require('../../shared/utils/asyncHandler')
const sendResponse = require('../../shared/utils/sendResponse')
const authValidation = require('./auth.validation')
const {
    REFRESH_TOKEN_EXPIRY_MS
} = require('./auth.constants')
const authService = require('./auth.service')

const registerUser = asyncHandler(async (req, res) => {
    const userData = authValidation.validateRegisterInput(
        req.body || {}
    )

    const result = await authService.register(userData)

    return sendResponse(
        res,
        201,
        'User registered successfully',
        result
    )
})

const resendVerificationEmail = asyncHandler(async (req, res) => {
    const normalizedEmail = authValidation.validateEmail(
        req.body?.email
    )

    await authService.resendVerificationEmail(normalizedEmail)

    return sendResponse(
        res,
        200,
        'If the account requires verification, an email will be sent.',
        null
    )
})

const loginUser = asyncHandler(async (req, res) => {
    const loginData = authValidation.validateLoginInput(
        req.body || {}
    )

    const result = await authService.login(loginData)

    const { refreshToken, ...responseData } = result

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production'
        ? 'none'
        : 'strict',
        maxAge: REFRESH_TOKEN_EXPIRY_MS,
        path: '/api/auth'
    })

    return sendResponse(
        res,
        200,
        'Login successful',
        responseData
    )

})
const refreshAccessToken = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken

    const result = await authService.refreshAccessToken(
        refreshToken
    )

    const {
        refreshToken: newRefreshToken,
        ...responseData
    } = result

    res.cookie('refreshToken', newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production'
        ? 'none'
        :'strict',
        maxAge: REFRESH_TOKEN_EXPIRY_MS,
        path: '/api/auth'
    })

    return sendResponse(
        res,
        200,
        'Access token refreshed successfully',
        responseData
    )
})

const logoutUser = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken

    await authService.logout(refreshToken)

    res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production'
        ? 'none'
        : 'strict',
        path: '/api/auth'
    })

    return sendResponse(
        res,
        200,
        'Logged out successfully',
        null
    )
})


const verifyEmail = asyncHandler(async (req, res) => {
    const token = authValidation.validateVerificationToken(
        req.params.token
    )

    const result = await authService.verifyEmail(token)

    return sendResponse(
        res,
        200,
        'Email verified successfully',
        result
    )
})

const getMe = asyncHandler(async (req, res) => {
    const user = req.user

    return sendResponse(
        res,
        200,
        'User profile fetched successfully',
        {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isEmailVerified: user.isEmailVerified
        }
    )
})

const verifyEmailOtp = asyncHandler(async (req, res) => {
    const otpData = authValidation.validateEmailOtp(
        req.body || {}
    )

    const result = await authService.verifyEmailOtp(otpData)

    return sendResponse(
        res,
        200,
        'Email verified successfully',
        result
    )
})

module.exports = {
    registerUser,
    verifyEmail,
    resendVerificationEmail,
    loginUser,
    refreshAccessToken,
    logoutUser,
    getMe,
    verifyEmailOtp
}