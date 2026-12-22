const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',

    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }

})
const verifySMTP = async() =>{
    return await transporter.verify()
}

const send = async (options) => {
    return await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: options.email,
        subject: options.subject,
        html: options.html
    })
}
module.exports = { 
    send,
    verifySMTP
}