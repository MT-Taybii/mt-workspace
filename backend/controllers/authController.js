const User = require('../models/user')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')
const sendResponse = require('../utils/sendResponse')

const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body


    if (!name || !email || !password) {
        throw new AppError('Please provide all required fields', 400)
    }

    const normalizedEmail = email.trim().toLowerCase()


    const existingUser = await User.findOne({
        email: normalizedEmail
    })

    if (existingUser) {
        throw new AppError('Email is already registered', 409)
    }

    const user = await User.create({
        name,
        email: normalizedEmail,
        password
    })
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

module.exports = { registerUser }

