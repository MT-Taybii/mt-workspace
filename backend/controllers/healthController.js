const asyncHandler = require('../utils/asyncHandler')
const sendResponse = require('../utils/sendResponse')
const testLogging = asyncHandler(async (req, res) =>{
    throw new Error('Winston logging test')
})


const getHealth = asyncHandler(async (req, res) => {
        sendResponse(
            res,
            200,
            'MT workspace Backend is running!'
        )
})

module.exports = { getHealth, testLogging }