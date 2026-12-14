import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (data) => {

    try {

        const info = await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: process.env.OWNER_EMAIL,

            replyTo: data.email,

            subject: "New Contact Form Enquiry",

            text: `
You have received a new enquiry!

Name: ${data.name}

Email: ${data.email}

Enquiry: ${data.enquiry}

Message: ${data.message}
            `

        });

        console.log("Email sent successfully:", info.messageId);

        return info;

    } catch (error) {

        console.log("Email sending error:", error);

        throw error;
    }
};

export default sendEmail;