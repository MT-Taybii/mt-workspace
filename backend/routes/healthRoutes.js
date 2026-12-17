const express = require('express')
const router = express.Router()

const {
    getHealth,
    testServerError
} = require('../controllers/healthController')

router.get('/', getHealth)
router.get('/test-server-error', testServerError)

module.exports = router