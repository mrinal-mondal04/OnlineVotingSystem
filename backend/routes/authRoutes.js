import express from "express";
import { loginUser, registerUser, verifyOTP, verifyQR } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/verify-otp", verifyOTP);
router.post("/verify-qr", verifyQR);
export default router;