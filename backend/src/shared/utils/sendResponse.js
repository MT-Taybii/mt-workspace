const ApiResponse = require("./ApiResponse")

const sendResponse = (res,statusCode, message, data = null) => {
    res.status(statusCode).json(
        new ApiResponse(statusCode, message, data)
    )
}

module.exports = sendResponse