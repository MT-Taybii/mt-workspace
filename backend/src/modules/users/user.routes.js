const express = require('express')

const {
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser
} = require('./user.controller')

const authenticate = require('../../middleware/authenticate')

const router = express.Router()

router.get('/', authenticate, getAllUsers)

router.get('/:userId', authenticate, getUserById)
