// import dotenv from "dotenv";
// dotenv.config({ path: "./.env" });
import SibApiV3Sdk from "sib-api-v3-sdk";

const client = SibApiV3Sdk.ApiClient.instance;
const apiKey = client.authentications["api-key"];

apiKey.apiKey = process.env.BREVO_API_KEY;
const emailApi = new SibApiV3Sdk.TransactionalEmailsApi();

export const sendOTP = async (email, otp) => {
  try {
    await emailApi.sendTransacEmail({
      sender: {
        email: process.env.BREVO_SENDER_EMAIL,
        name: "Voting App",
      },
      to: [{ email }],
      subject: "Your OTP Code",
      htmlContent: `<h2>Your OTP is ${otp}</h2>`,
    });

    console.log("Email sent");
  } catch (err) {
    console.error("Email error:", err);
  }
};