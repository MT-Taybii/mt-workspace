const User = require('../models/user')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')
const sendResponse = require('../utils/sendResponse')
const validator = require('validator')


const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body


    if (!name || !email || !password) {
        throw new AppError('Please provide all required fields', 400)
    }

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        throw new AppError('All fields must be strings', 400)
    }

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedName = name.trim()

    if(!validator.isEmail(normalizedEmail)) {
        throw new AppError('Please provide a valid email address', 400)
    }
    
    const existingUser = await User.findOne({
        email: normalizedEmail
    })

    if(!normalizedName || !normalizedEmail) {
        throw new AppError('Name and Email cannot be empty', 400)
    }

    if (existingUser) {
        throw new AppError('Email is already registered', 409)
    }

    const user = await User.create({
        name: normalizedName,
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

