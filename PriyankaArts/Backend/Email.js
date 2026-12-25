import dotenv from "dotenv";
dotenv.config();
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (data) => {
  try {
    console.log(
  "Resend API key loaded:",
  Boolean(process.env.RESEND_API_KEY)
);
    const { data: result, error } = await resend.emails.send({
      from: "Priyanka Arts <onboarding@resend.dev>",
      to: [process.env.OWNER_EMAIL],
      replyTo: data.email,
      subject: "New Contact Form Enquiry",
      text: `
Name: ${data.name}
Email: ${data.email}
Enquiry: ${data.enquiry}
Message: ${data.message}
      `,
    });

    if (error) {
      throw new Error(error.message);
    }

    console.log("Email sent:", result.id);
    return result;

  } catch (error) {
    console.error("Email sending error:", error);
    throw error;
  }
};

export default sendEmail;
