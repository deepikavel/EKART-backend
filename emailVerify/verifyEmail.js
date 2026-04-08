import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import "dotenv/config";

export const verifyEmail = (token, email) => {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS, // App password (not normal Gmail password)
    },
  });

  const mailConfigurations = {
    from: process.env.MAIL_USER,
    to: email,
    subject: "Email Verification",
    text: `Hi! There,
You have recently registered in our website.
Please click the link below to verify your email:

http://localhost:5173/verify/${token}

Thanks`,
  };

  transporter.sendMail(mailConfigurations, function (error, info) {
    if (error) {
      console.log(error);
      return;
    }
    console.log("Email Sent Successfully");
    console.log(info);
  });
};