const express = require('express')
const { getHealth } = require('./health.controller')

const router = express.Router()

const { 
    getHealth
} = require('./health.controller')

router.get('/', getHealth)

module.exports = router