const asyncHandler = require('../utils/asyncHandler')
const ApiResponse = require('../utils/ApiResponse')

const getHealth = asyncHandler(async (req, res) => {
    res.status(200).json(
        new ApiResponse(
            200,
            'MT workspace Backend is running!'
        )
    )
})

module.exports = { getHealth }