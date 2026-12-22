const AppError = require('../utils/AppError')
const ApiResponse = require('../utils/ApiResponse')
const logger = require('../utils/logger')

const notFound = (req, res, next) => {
    const error = new AppError(
        `Route not found: ${req.originalUrl}`,
        404
    )

    next(error)

}

const errorHandler = (error, req, res, next) => {


    const statusCode = error.statusCode || 500
    logger.error({
        message:error.message,
        stack:error.stack,
        statusCode: error.statusCode || 500,
        method: req.method,
        url: req.originalUrl
    })

    if (process.env.NODE_ENV === 'development') {
        return res.status(statusCode).json(

            new ApiResponse(

                statusCode,
                error.message || 'Internal Server Error'
            )
        )
    }

    return res.status(statusCode).json(
        new ApiResponse(
            statusCode,
            statusCode >= 500
                ? 'Internal Server Error'
                : error.message
        )
    )

}


module.exports = { notFound, errorHandler }