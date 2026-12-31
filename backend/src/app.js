const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const authRoutes = require('./modules/auth/auth.routes')
const healthRoutes = require('./modules/health/health.routes')
const AppError = require('./shared/utils/AppError')
const errorHandler = require('./middleware/errorHandler')
const userRoutes = require('./modules/users/user.routes')

const app = express()

app.use(helmet())

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}))

app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true, limit: '10kb' }))
app.use(cookieParser())

app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)

app.use((req, res, next) => {
    next(
        new AppError(
            `Route ${req.originalUrl} not found`,
            404
        )
    )
})

app.use(errorHandler)

module.exports = app