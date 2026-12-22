const verificationEmail = (name, verificationUrl) => {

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

            <p>Please verify your email address by clicking the button below:</p>

            <a href="${verificationUrl}"
               style="display:inline-block; padding:12px 20px;
               background-color:#2563eb; color:#ffffff;
               text-decoration:none; border-radius:5px;">
                Verify Email
            </a>

            <p>This verification link will expire in 10 minutes.</p>

            <p>If you did not create this account, please ignore this email.</p>

            <p>Regards,<br>MT Workspace Team</p>

        </body>
        </html>
    `
}

module.exports = verificationEmail