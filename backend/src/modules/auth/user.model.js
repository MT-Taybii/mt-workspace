const mongoose = require('mongoose')
const bcrypt = require('bcrypt')


const userSchema = new mongoose.Schema({

    name:{
        type: String,
        required: true,
        trim: true
    },

    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    
    phoneNumber:{
        type: String,
        required: true,
        trim: true
    },

    isPhoneVerified: {
        type: Boolean,
        default: false
    },

    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false
    },

    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },
    
    emailVerificationToken: {
        type: String,
        select: false
    },

    emailVerificationExpires:{
        type: Date,
        select: false
    },

    refreshToken: {
        type: String,
        select: false
    },

    refreshTokenExpires: {
        type: Date,
        select: false
    },

    isActive: {
        type: Boolean,
        default: true
    },
    emailVerificationOtp: {
        type: String,
        select: false
    },

    emailVerificationOtpExpires: {
        type: Date,
        select: false
    },

    emailVerificationOtpAttempts: {
        type: Number,
        default: 0,
        select: false
    }
}, {
    timestamps: true
})

userSchema.pre('save', async function() {
    if(!this.isModified('password')) return

    this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model('User', userSchema)

module.exports = User