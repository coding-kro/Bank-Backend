import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Ledger" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

export async function sendRegistrationEmail(userEmail, name) {
  const subject = "🎉 Welcome to Backend Ledger – Let's Get Started!";

  const text = `
Hello ${name},

Welcome to Backend Ledger!

We're thrilled to have you join our community. Your account has been successfully created, and you're now ready to explore everything Backend Ledger has to offer.

If you have any questions or need assistance, our team is always here to help.

Best regards,
The Backend Ledger Team
`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Welcome to Backend Ledger</title>
</head>
<body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color:#f4f6f9;">
  <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.05);">
    
    <!-- Header Image -->
    <tr>
      <td align="center" style="background-color:#1e293b; padding:20px;">
        <img src="https://images.pexels.com/photos/53621/calculator-calculation-insurance-finance-53621.jpeg" alt="Backend Ledger Logo" width="150" style="display:block;" />
      </td>
    </tr>

    <!-- Welcome Section -->
    <tr>
      <td style="padding:30px;">
        <h2 style="color:#1e293b; margin-top:0;">Welcome to Backend Ledger, ${name}! 🎉</h2>
        <p style="color:#475569; font-size:16px; line-height:1.6;">
          We're excited to have you on board. Your account has been successfully created, and you're now ready to start managing and tracking your records efficiently.
        </p>
        <p style="color:#475569; font-size:16px; line-height:1.6;">
          If you have any questions or need assistance, feel free to reach out. We're here to help you every step of the way.
        </p>

        <!-- CTA Button -->
        <!-- <div style="text-align:center; margin:30px 0;">
           <a href="/" 
             style="background-color:#2563eb; color:#ffffff; text-decoration:none; padding:12px 25px; border-radius:6px; font-size:16px; display:inline-block;">
             Go to Dashboard
           </a>
        </div> -->

        <p style="color:#64748b; font-size:14px;">
          Best regards,<br/>
          <strong>The Backend Ledger Team</strong>
        </p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td align="center" style="background-color:#f1f5f9; padding:15px; font-size:12px; color:#94a3b8;">
        © ${new Date().getFullYear()} Backend Ledger. All rights reserved.
      </td>
    </tr>

  </table>
</body>
</html>
`;
  await sendEmail(userEmail, subject, text, html);
}
