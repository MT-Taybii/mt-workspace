const User = require('../models/user')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')
const crypto = require('crypto')
const sendResponse = require('../utils/sendResponse')
const { sendEmail } = require('../utils/email/emailService')
const verificationEmail = require('../utils/email/templates/verificationEmail')
const  { generateAccessToken } = require('../routes/config/jwt')
const { validateEmail } = require('../utils/validators/authValidator')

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
    const existingUser = await User.findOne({
        email: normalizedEmail
    })

    if (existingUser) {
        throw new AppError('Email is already registered', 409)
    }

    //8. generate verification token
    const verificationToken = crypto.randomBytes(32).toString('hex')

    //9. hash verificaton token
    const hashedToken = crypto
        .createHash('sha256')
        .update(verificationToken)
        .digest('hex')

    //10. set token expiry (10 minutes)
    const verificationExpires = Date.now() + 10 * 60 * 1000

    //11. create user in database
    const user = await User.create({
        name: normalizedName,
        email: normalizedEmail,
        password,
        emailVerificationToken: hashedToken,
        emailVerificationExpires: verificationExpires
    })
    //12. generate verifiction URL
    const verificationUrl =
        `${process.env.API_BASE_URL}/api/auth/verify-email/${verificationToken}`

    //13. generate email HTML
    const html = verificationEmail(
        normalizedName,
        verificationUrl
    )

    //14. send Verification Email
    await sendEmail({
        email: normalizedEmail,
        subject: 'Verify Your MT Workspace Account',
        html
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

    //6. find user by email
    const user = await User.findOne({
        email: normalizedEmail
    })

    //7. check if user exists and is not varified
    if (user && !user.isEmailVerified) {

        //8. generate new verification token
        const verificationToken = crypto.randomBytes(32).toString('hex')


        //9. hash verification token
        const hashedToken = crypto
            .createHash('sha256')
            .update(verificationToken)
            .digest('hex')

        //10. set verification token expiry
        const verificationExpires = Date.now() + 10 * 60 * 1000

        //11. save new verification token and expiry
        user.emailVerificationToken = hashedToken
        user.emailVerificationExpires = verificationExpires

        await user.save()

        //12. create verification URL
        const verificationUrl = `${process.env.API_BASE_URL}/api/auth/verify-email/${verificationToken}`

        //13. generate verification email HTML
        const html = verificationEmail(user.name, verificationUrl)

        //14. send verification email
        await sendEmail({
            email: normalizedEmail,
            subject: 'Verify Your MT Workspace Account',
            html
        })

    }
    sendResponse(
        res,
        200,
        'If the account requires verification, an email will be sent.', null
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
})
const verifyEmail = asyncHandler(async (req, res) => {
    //1. get verification token URL
    const { token } = req.params

    //2. check token
    if (typeof token !== 'string' || !token) {
        throw new AppError('Verification token is required', 400)
    }

    //3. hash recieved token
    const hashedToken = crypto
        .createHash('sha256')
        .update(token)
        .digest('hex')

    //4. find user with valid token
    const user = await User.findOne({
        emailVerificationToken: hashedToken,
        emailVerificationExpires: { $gt: Date.now() }
    }).select('+emailVerificationToken +emailVerificationExpires')

    //5. chack token validity
    if (!user) {
        throw new AppError('Invalid or expired verification link', 400)
    }

    //6. verify user email
    user.isEmailVerified = true

    //7. remove verification token
    user.emailVerificationToken = undefined
    user.emailVerificationExpires = undefined

    //8. save updated user
    await user.save()

    //9. send response
    sendResponse(
        res,
        200,
        'Email verified successfully',
        {
            email: user.email,
            isEmailVerified: user.isEmailVerified
        }
    )

})

module.exports = {
    registerUser,
    verifyEmail,
    resendVerificationEmail, 
    loginUser
}

