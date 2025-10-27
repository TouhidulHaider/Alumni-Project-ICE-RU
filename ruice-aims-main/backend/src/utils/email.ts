import nodemailer from "nodemailer";

import { ENV } from "../config/env.js";
import { otpEmailTemplate } from "../templates/emailTemplate.js";

export const sendOTP = async (email: string, otp: string) => {
  const transporter = nodemailer.createTransport({
    service: ENV.SMTP_SERVICE,
    auth: {
      user: ENV.SMTP_USER,
      pass: ENV.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"RU Alumni Verification" <${ENV.SMTP_USER}>`,
    to: email,
    subject: "Email Verification - RU Alumni Portal",
    html: otpEmailTemplate(otp),
  };

  await transporter.sendMail(mailOptions);
};

export const sendLink = async (
  email: string,
  emailTemplate: (link: string) => string,
  link: string
): Promise<void> => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: ENV.SMTP_USER,
      pass: ENV.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"RU ICE Alumni Association" <${ENV.SMTP_USER}>`,
    to: email,
    subject: "Reset Password - RU ICE Alumni Portal",
    html: emailTemplate(link),
  };

  await transporter.sendMail(mailOptions);
};
