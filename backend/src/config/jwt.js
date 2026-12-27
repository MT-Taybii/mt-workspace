const jwt = require('jsonwebtoken')
const crypto = require('crypto')

const generateAccessToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: '15m'
        }
    )
}
const verifyAccessToken = (token) => {
    return jwt.verify(
        token,
        process.env.JWT_ACCESS_SECRET
    )
}

const generateRefreshToken = () => {
    return crypto.randomBytes(64).toString('hex')
}

const hashRefreshToken = ( token ) => {
    return crypto
        .createHash('sha256')
        .update(token)
        .digest('hex')
}

module.exports = {
    generateAccessToken,
    verifyAccessToken,
    generateRefreshToken,
    hashRefreshToken
}