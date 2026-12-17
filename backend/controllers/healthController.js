const asyncHandler = require('../utils/asyncHandler')
const sendResponse = require('../utils/sendResponse')

const testServerError = asyncHandler(async (req, res) => {
    throw new Error('Database connection failed: SECRET DETAILS')
})

const getHealth = asyncHandler(async (req, res) => {
        sendResponse(
            res,
            200,
            'MT workspace Backend is running!'
        )
})

module.exports = { getHealth, testServerError }