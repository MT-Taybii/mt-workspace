const connectDB = require('./config/db')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const cookieParser = require('cookie-parser')
const healthRoutes = require('./routes/healthRoutes')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')


require('dotenv').config()

const app = express()
const PORT =process.env.PORT || 5000

app.use(helmet())

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.get('/',(req, res)=>{
res.json({
    message: 'MT workspace Backend is running!'
})
})

app.use('/api/health', healthRoutes)
app.use(notFound)
app.use(errorHandler)

const startServer = async() => {

    try{
   
    await connectDB()
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`)
    })
     } catch(error){
        console.error('Server startup failed:', error.message)
        process.exit(1)
     }
}
startServer()