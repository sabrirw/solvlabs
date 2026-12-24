import sendEmail from '../config/email.js'; 

const sendEmailController = async (req, res) => {
    const {
        name,
        email,
        company,
        role,
        service,
        description,
        privacyAccepted,
    } = req.body || {};

    if (!name || !email || !description || privacyAccepted !== true) {
        return res.status(400).json({
            success: false,
            error: 'Name, email, project description, and privacy acknowledgement are required.',
        });
    }

    const message = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || '-'}`,
        `Role: ${role || '-'}`,
        `Help topic: ${service || '-'}`,
        'Privacy acknowledged: Yes',
        '',
        'Project description:',
        description,
    ].join('\n');

    try {
        await sendEmail({ email, subject: `New project enquiry from ${name}`, message });
        res.json({
            success: true,
            message: 'Your enquiry was sent successfully. We will be in touch.',
        });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({
            success: false,
            error: 'Message could not be sent. Please try again later.',
        });
    }
};

export default sendEmailController;