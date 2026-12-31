const express = require('express')

const {
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser
} = require('./user.controller')

const authenticate = require('../../middleware/authenticate')

const authorizeRoles = require('../../middleware/authorizeRoles')

const router = express.Router()

router.get(
    '/',
    authenticate,
    authorizeRoles('admin'),
    getAllUsers
)

router.get('/:userId', authenticate, getUserById)

router.patch('/:userId', authenticate, updateUser)

router.delete(
    '/:userId',
    authenticate,
    authorizeRoles('admin'),
    deleteUser
)

module.exports = router