const verificationEmail = (name, verificationUrl, otp) => {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Email Verification</title>
        </head>

        <body style="font-family: Arial, sans-serif;">

            <h2>Hello ${name},</h2>

            <p>Thank you for registering with MT Workspace.</p>

            <p>Please verify your email address using either method below:</p>

            <a href="${verificationUrl}"
               style="display:inline-block; padding:12px 20px;
               background-color:#2563eb; color:#ffffff;
               text-decoration:none; border-radius:5px;">
                Verify Email
            </a>

            <p>This verification link will expire in 10 minutes.</p>

            <p>Or enter the following OTP:</p>

            <h2 style="color:#2563eb; letter-spacing:6px;">
                ${otp}
            </h2>

            <p>This OTP will expire in 5 minutes.</p>

            <p>Do not share this OTP with anyone.</p>

            <p>If you did not create this account, please ignore this email.</p>

            <p>Regards,<br>MT Workspace Team</p>

        </body>
        </html>
    `
}

module.exports = verificationEmail