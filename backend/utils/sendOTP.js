import { createTransport } from "nodemailer";

const sendOtp = async (email, otp) => {
    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.log(`[OTP LOG] EMAIL_USER or EMAIL_PASS not set. Generated OTP for ${email}: ${otp}`);
            return;
        }
        const transporter = createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            family: 4, 
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            },
            connectionTimeout: 15000,
            greetingTimeout: 15000,
            socketTimeout: 15000
        });
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Your OTP Code",
            html: `<h2>Your OTP is ${otp}</h2>`
        });
        console.log(`[OTP LOG] Email sent successfully to ${email}`);
    } catch (error) {
        console.error(`[OTP LOG ERROR] Could not send OTP email to ${email}:`, error.message);
        console.log(`[OTP FALLBACK] Generated OTP for ${email} is: ${otp}`);
    }
};

export default sendOtp;