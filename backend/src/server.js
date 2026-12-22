require('dotenv').config()

const connectDB = require('./config/db')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const cookieParser = require('cookie-parser')
const healthRoutes = require('./routes/healthRoutes')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')
const authRoutes = require('./routes/authRoutes')
const { verifySMTP } = require('./utils/email/providers/smtpProvider')





const app = express()
const PORT = process.env.PORT || 5000

app.use(helmet())

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.get('/', (req, res) => {
    res.json({
        message: 'MT workspace Backend is running!'
    })
})

app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use(notFound)
app.use(errorHandler)

const startServer = async () => {

    try {
        if (
            !process.env.MONGODB_URI ||
            !process.env.CLIENT_URL ||
            !process.env.SMTP_HOST ||
            !process.env.SMTP_PORT ||
            !process.env.SMTP_USER ||
            !process.env.SMTP_PASS
        ) {
            throw new Error('Required environment variables are missing')
        }
        await verifySMTP()
        console.log('SMTP connection verified successfully')

        await connectDB()

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`)
        })
        
    } catch (error) {
        console.error('Server startup failed:', error.message)
        process.exit(1)
    }
}
startServer()