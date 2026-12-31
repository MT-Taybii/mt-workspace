const express = require('express')
const { getHealth } = require('./health.controller')
const userRoutes = require('./modules/users/user.routes')

const router = express.Router()

router.get('/', getHealth)

module.exports = router