// import User from "../models/User.js";
// import generateToken from "../utils/generateToken.js";

// // Register User
// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     // check existing user
//     const existingUser = await User.findOne({ email });
//     if (existingUser)
//       return res.status(400).json({ message: "User already exists" });

//     // create new user
//     const user = await User.create({
//       name,
//       email,
//       password,
//       role: role || "buyer",
//       credits: 50, // initial credits
//     });

//     res.status(201).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       credits: user.credits,
//       token: generateToken(user._id),
//     });
//   } catch (error) {
//     console.error("Register Error:", error);
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// // Login User
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user)
//       return res.status(400).json({ message: "Invalid Email or Password" });

//     const passwordMatch = await user.matchPassword(password);
//     if (!passwordMatch)
//       return res.status(400).json({ message: "Invalid Email or Password" });

//     res.json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       credits: user.credits,
//       token: generateToken(user._id),
//     });
//   } catch (error) {
//     console.error("Login Error:", error);
//     res.status(500).json({ message: "Server Error" });
//   }
// };

import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { transporter } from "../config/mailer.js";

// OTP Stores
let signupOtpStore = {};
let resetOtpStore = {};

// --------------------------------------------------
// SEND OTP FOR SIGNUP
// --------------------------------------------------
export const sendSignupOtp = async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email) return res.status(400).json({ message: "Email required" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const otp = Math.floor(100000 + Math.random() * 900000);

    signupOtpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 };

    await transporter.sendMail({
      from: `"Creator Store" <abhishek5279p@gmail.com>`,
      to: email,
      subject: "Email Verification OTP",
      text: `Hello ${name || "User"}, your OTP is ${otp}. It expires in 5 minutes.`,
    });

    res.json({ message: "OTP sent" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// --------------------------------------------------
// REGISTER USER
// --------------------------------------------------
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, otp } = req.body;

    if (!email || !password || !otp)
      return res.status(400).json({ message: "All fields are required" });

    const otpData = signupOtpStore[email];
    if (!otpData) return res.status(400).json({ message: "OTP not sent" });

    if (Date.now() > otpData.expires)
      return res.status(400).json({ message: "OTP expired" });

    if (otpData.otp != otp)
      return res.status(400).json({ message: "Invalid OTP" });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "User already exists" });

    const user = await User.create({
      name,
      email,
      password, // plain text
      role: role || "buyer",
      credits: 50,
    });

    delete signupOtpStore[email];

    res.json({
      message: "Registration Successful",
      user,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: "Registration failed" });
  }
};

// --------------------------------------------------
// LOGIN USER
// --------------------------------------------------
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email & Password required" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid Email or Password" });

    if (user.password !== password)
      return res.status(400).json({ message: "Invalid Email or Password" });

    res.json({
      message: "Login Successful",
      user,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};

// --------------------------------------------------
// SEND OTP FOR FORGOT PASSWORD
// --------------------------------------------------
export const sendForgotOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "Email not found" });

    const otp = Math.floor(100000 + Math.random() * 900000);

    resetOtpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 };

    await transporter.sendMail({
      from: `"Creator Store" <abhishek5279p@gmail.com>`,
      to: email,
      subject: "Password Reset OTP",
      text: `Your OTP is ${otp}. It expires in 5 minutes.`,
    });

    res.json({ message: "OTP sent" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// --------------------------------------------------
// RESET PASSWORD
// --------------------------------------------------
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const otpData = resetOtpStore[email];
    if (!otpData)
      return res.status(400).json({ message: "OTP not sent" });

    if (Date.now() > otpData.expires)
      return res.status(400).json({ message: "OTP expired" });

    if (otpData.otp != otp)
      return res.status(400).json({ message: "Invalid OTP" });

    await User.findOneAndUpdate({ email }, { password: newPassword });

    delete resetOtpStore[email];

    res.json({ message: "Password Reset Successful" });
  } catch (err) {
    res.status(500).json({ message: "Reset failed" });
  }
};
