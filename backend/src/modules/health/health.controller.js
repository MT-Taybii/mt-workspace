const sendResponse = require('../../shared/utils/sendResponse')

const getHealth = (req, res) => {
    return sendResponse(
        res,
        200,
        'MT workspace Backend is running!'
    )
}

module.exports = { getHealth }