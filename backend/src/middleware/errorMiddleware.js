const ApiResponse = require('../shared/utils/ApiResponse')
const logger = require('../shared/utils/logger')

const globalErrorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500

    logger.error({
        message: error.message,
        stack: error.stack,
        statusCode,
        method: req.method,
        url: req.originalUrl
    })

    const isDevelopment = process.env.NODE_ENV === 'development'

    const message = isDevelopment || statusCode < 500
        ? error.message
        : 'Internal Server Error'

    return res.status(statusCode).json(
        new ApiResponse(statusCode, message)
    )
}

module.exports = globalErrorHandler