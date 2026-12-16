const asyncHandler = require('../utils/asyncHandler')
    
const getHealth = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        message: 'MT workspace Backend is running!'
    })
})

module.exports = { getHealth }