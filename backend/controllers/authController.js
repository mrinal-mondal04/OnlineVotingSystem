import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import QRCode from "qrcode";
import { sendOTP } from "../services/emailService.js";
export const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, uniqueId, dob, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      firstName,
      lastName,
      email,
      phone,
      uniqueId,
      dob,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { uniqueId, password } = req.body;

    const user = await User.findOne({ uniqueId });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = otp;
    user.otpExpires = Date.now() + 5 * 60 * 1000;

    await user.save();

    try {
      await sendOTP(user.email, otp);
    } catch (err) {
      return res.status(500).json({
        message: "Failed to send OTP email",
      });
    }

    console.log("OTP:", otp);

    res.json({
      message: "OTP sent successfully",
      uniqueId: user.uniqueId,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    const { uniqueId, otp } = req.body;

    const user = await User.findOne({ uniqueId });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // 🔐 Generate JWT token
    const token = jwt.sign(
      { id: user._id },
      "secretkey",
      { expiresIn: "10m" }
    );

    // 📷 Convert token to QR
    const qrImage = await QRCode.toDataURL(token);

    // clear OTP
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    res.json({
      message: "OTP verified",
      qr: qrImage, // base64 image
      token: token // (for debugging)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyQR = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ message: "Token missing" });
    }

    // verify JWT
    const decoded = jwt.verify(token, "secretkey");

    // find user
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    res.json({
      message: "Login successful 🎉",
      user: {
        _id: user._id,
        firstName: user.firstName,
        uniqueId: user.uniqueId,
      },
    });

  } catch (error) {
    return res.status(400).json({
      message: "Invalid or expired QR token",
    });
  }
};