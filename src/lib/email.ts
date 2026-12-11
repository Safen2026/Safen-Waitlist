
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

export async function sendWelcomeEmail(
  email: string,
  fullName: string,
) {
  await transporter.sendMail({
    from: `"SAFEN" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Welcome to SAFEN!",
    text: `Hey ${fullName},

Thanks for joining the SAFEN waitlist! We're excited to have you with us.

We're working hard behind the scenes to bring SAFEN to life, and we'll keep you updated as we make progress towards launch.

Expect occasional updates, exciting announcements, and details on early access.

Thanks for being part of the journey.

Stay safe,
The SAFEN Team`,
  });
}
