require('dotenv').config()
const connectDB = require('./config/db')
const app = require('./app')
const { verifySMTP } = require('./shared/utils/email/providers/smtpProvider')

const PORT = process.env.PORT || 5000

const startServer = async () => {
    try {


        const requiredEnvVariables = [
            'MONGODB_URI',
            'CLIENT_URL',
            'JWT_ACCESS_SECRET',
            'API_BASE_URL',
            'SMTP_HOST',
            'SMTP_PORT',
            'SMTP_USER',
            'SMTP_PASS'
        ]

        const missingVariables = requiredEnvVariables.filter(
            (variable) => !process.env[variable]
        )

        if (missingVariables.length > 0) {
            throw new Error(
                `Missing environment variables: ${missingVariables.join(', ')}`
            )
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