const smtpProvider = require('./providers/smtpProvider')

const sendEmail = async ({email, subject, html}) => {
    if ( !email || !subject || !html ){
        throw new Error('Email, subject and html are required')
    }

    return await smtpProvider.send({
        email,
        subject,
        html
    })
}

module.exports = { sendEmail }