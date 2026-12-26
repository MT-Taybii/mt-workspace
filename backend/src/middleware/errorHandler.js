
const ApiResponse = require('../shared/utils/ApiResponse')
const logger = require('../shared/utils/logger')

const errorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500

    logger.error({
        message: error.message,
        stack: error.stack,
        statusCode,
        method: req.method,
        url: req.originalUrl
    })

    const isDevelopment = process.env.NODE_ENV === 'development'

    const message = error.isOperational
        ? error.message
        : 'Internal Server Error'

    const response = new ApiResponse(
        statusCode,
        message,
        isDevelopment && !error.isOperational
            ? { stack: error.stack }
            : null
    )

    return res.status(statusCode).json(response)
}

module.exports = errorHandler