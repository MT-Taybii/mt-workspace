const express = require('express')
const router = express.Router()

const { 
    getHealth,
    testLogging 
} = require('../controllers/healthController')

router.get('/', getHealth)
router.get('/test-logging', testLogging)

module.exports = router