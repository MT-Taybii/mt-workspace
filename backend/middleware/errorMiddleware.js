const AppError = require('../utils/AppError')

const notFound = (req, res, next) => {
    const error = new AppError(
          `Route not found: ${req.originalUrl}`, 
            404
         )
         next(error)
    }

const errorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500
    res.status(statusCode).json({
       
        success: false,

        status: error.status || 'error',
        message: error.message || 'Internal Server Error'
    })

}

module.exports = { notFound, errorHandler }