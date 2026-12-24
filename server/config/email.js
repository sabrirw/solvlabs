import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const sendEmail = (options) =>
    transporter.sendMail({
        from: { name: `${options.email} via SOLVLABS`, address: process.env.SMTP_USER },
        to: process.env.SMTP_USER,
        replyTo: options.email,
        subject: options.subject,
        text: options.message,
    });

export default sendEmail;