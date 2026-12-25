const winston = require('winston')
const path = require('path')
const fs = require('fs')

const logsDirectory = path.join(__dirname, '../../../logs')

fs.mkdirSync(logsDirectory, { recursive: true })

const errorLogFile = path.join(logsDirectory, 'error.log')

const logger = winston.createLogger({
    level: 'error',

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
        ),

        transports: [
        new winston.transports.File({
            filename: errorLogFile
        })
    ]
})

module.exports = logger