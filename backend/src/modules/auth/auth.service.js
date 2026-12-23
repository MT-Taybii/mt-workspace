const crypto = require('crypto')
const AppError = require('../../shared/utils/AppError')
const authRepository = require('./auth.repository')
const { generateAccessToken } = require('../../config/jwt')
const { sendEmail } = require('../../shared/utils/email/emailService')
const verificationEmail = require('../../shared/utils/email/templates/verificationEmail')


class AuthService {
    async register({ name, email, password})
}