const asyncHandler = require('../../shared/utils/asyncHandler')
const AppError = require('../../shared/utils/AppError')
const sendResponse = require('../../shared/utils/sendResponse')
const { validateEmail } = require('./auth.validation')
const authService = require('./auth.service')

const registerUser = asyncHandler(async (req, res) => {

    //1. get user input
    const { name, email, password } = req.body

    //2. check requird failds
    if (!name || !email || !password) {
        throw new AppError('Please provide all required feilds', 400)
    }


    //3. check data type
    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        throw new AppError('All feilds must be strings', 400)
    }

    //4. normalize user input
    const normalizedName = name.trim()

    //5. validate and normalize email
    const normalizedEmail = validateEmail(email)

    //6. check empty fields
    if (!normalizedName) {
        throw new AppError('Name cannot be empty', 400)
    }

    //7. check existing user
    const user = await authService.register({
        name: normalizedName,
        email: normalizedEmail,
        password
    })

    //15. send response
    sendResponse(
        res,
        201,
        'User registered successfully',
        {
            id: user._id,
            name: user.name,
            email: user.email
        }
    )
})
const resendVerificationEmail = asyncHandler(async (req, res) => {

    //1. get user email
    const { email } = req.body

    // 2. validate and normalize email
    const normalizedEmail = validateEmail(email)

    await authService.resendVerificationEmail(normalizedEmail)

    
    sendResponse(
        res,
        200,
        'If the account requires verification, an email will be sent.', 
        null
    )
})
const loginUser = asyncHandler( async (req, res) => {

    //1. get email and password
    const { email, password } = req.body

    //2. check required fields
    if (!email || !password) {
        throw new AppError('Email and password are required', 400)
    }

    //3. check data types
    if (typeof email !== 'string' || typeof password !== 'string') {
        throw new AppError('Email and password must be strings', 400)
    }

    
    //4. validate and normalize email
    const normalizedEmail = validateEmail(email)

    const result = await authService.login({
        email: normalizedEmail,
        password
    })

    sendResponse(
        res,
        200,
        'Login successful',
        result
    )
})
const verifyEmail = asyncHandler(async (req, res) => {
    //1. get verification token URL
    const { token } = req.params

    //2. check token
    if (typeof token !== 'string' || !token) {
        throw new AppError('Verification token is required', 400)
    }

    const result = await authService.verifyEmail(token)

    //9. send response
    sendResponse(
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
    loginUser
}

