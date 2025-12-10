// Portfolio Contact Form Server
// Using Express.js and Nodemailer

const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Email transporter configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Verify email configuration on startup
transporter.verify((error, success) => {
    if (error) {
        console.error('❌ Email configuration error:', error.message);
        console.log('\n📧 To fix this:');
        console.log('1. Make sure .env file has correct EMAIL_USER and EMAIL_PASS');
        console.log('2. For Gmail, use App Password (not your regular password)');
        console.log('3. Go to: https://myaccount.google.com/apppasswords');
    } else {
        console.log('✅ Email server is ready to send messages');
    }
});

// Contact form API endpoint
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please fill in all required fields'
            });
        }

        // Email content
        const mailOptions = {
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
            to: 'ashokkumarboya93@gmail.com',
            replyTo: email,
            subject: `Portfolio Contact: ${subject || 'New Message'} - From ${name}`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: 'Segoe UI', Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
                        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
                        .header { background: linear-gradient(135deg, #7c3aed 0%, #ec4899 100%); padding: 30px; text-align: center; }
                        .header h1 { color: white; margin: 0; font-size: 24px; }
                        .content { padding: 30px; }
                        .field { margin-bottom: 20px; }
                        .label { font-weight: 600; color: #7c3aed; margin-bottom: 5px; display: block; font-size: 14px; }
                        .value { color: #333; background: #f8f5ff; padding: 12px 16px; border-radius: 8px; border-left: 4px solid #7c3aed; }
                        .message-box { background: #f8f5ff; padding: 20px; border-radius: 12px; margin-top: 20px; }
                        .footer { background: #f8f5ff; padding: 20px; text-align: center; color: #666; font-size: 12px; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>📧 New Contact Message</h1>
                        </div>
                        <div class="content">
                            <div class="field">
                                <span class="label">From</span>
                                <div class="value">${name}</div>
                            </div>
                            <div class="field">
                                <span class="label">Email</span>
                                <div class="value"><a href="mailto:${email}">${email}</a></div>
                            </div>
                            <div class="field">
                                <span class="label">Subject</span>
                                <div class="value">${subject || 'General Inquiry'}</div>
                            </div>
                            <div class="message-box">
                                <span class="label">Message</span>
                                <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                            </div>
                        </div>
                        <div class="footer">
                            <p>This message was sent from your Portfolio Website</p>
                            <p>© 2025 BOYA ASHOK KUMAR</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        // Send email
        await transporter.sendMail(mailOptions);

        console.log(`✅ Email sent from ${name} (${email})`);

        res.json({
            success: true,
            message: 'Message sent successfully!'
        });

    } catch (error) {
        console.error('❌ Error sending email:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send message. Please try again later.'
        });
    }
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 Portfolio server running at http://localhost:${PORT}`);
    console.log('📧 Contact form API ready at /api/contact\n');
});
