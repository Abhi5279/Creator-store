// import express from "express";
// import { registerUser, loginUser } from "../controllers/authController.js";

// const router = express.Router();

// router.post("/register", registerUser);
// router.post("/login", loginUser);

// export default router;





import express from "express";
import {
  sendSignupOtp,
  registerUser,
  loginUser,
  sendForgotOtp,
  resetPassword,
} from "../controllers/authController.js";

const router = express.Router();

// ---------------------------------------
// AUTH ROUTES
// ---------------------------------------

// Send OTP for signup
router.post("/send-otp", sendSignupOtp);

// Register after OTP
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Forgot password: send OTP
router.post("/forgot-password/send-otp", sendForgotOtp);

// Reset password using OTP
router.post("/forgot-password/reset", resetPassword);

export default router;
