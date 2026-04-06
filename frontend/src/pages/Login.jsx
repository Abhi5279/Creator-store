import React, { useState, useContext } from "react";
import api from "../services/api"; // <--- ðŸ’¡ IMPORTANT: Ensure this file exists
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const PRIMARY = "#3B82F6";
const BG = "#FFFFFF";
const CARD = "#F9FAFB";
const TEXT = "#1F2937";
const SUBTLE = "#6B7280";
const BORDER = "#E5E7EB";

export default function Login() {
  const [step, setStep] = useState(1);
  // 1 = login
  // 2 = forgot password (send otp)
  // 3 = reset password

  const [form, setForm] = useState({
    email: "",
    password: "",
    otp: "",
    newPassword: ""
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handle = (e) => {
    // Only trim for email and password on blur or final submit, 
    // but here we use a common handler, so let's keep the original logic.
    setForm({ ...form, [e.target.name]: e.target.value.trim() });
  };

  // Function to extract error message from Axios response
  const getErrorMessage = (err) => {
    return err.response?.data?.message || "An unexpected error occurred.";
  };

  // ---------------------------------------------------------
  // LOGIN
  // ---------------------------------------------------------
  const loginNow = async () => {
    setError(null);
    if (!form.email || !form.password) {
      setError("Enter email & password");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("http://localhost:5000/api/auth/login", {
        email: form.email,
        password: form.password
      });

      setLoading(false);

      const data = res.data;

      const userData = {
        id: data.user._id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        credits: data.user.credits,
        token: data.token
      };

      // Store user data and token
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", data.token);

      login(userData);
      navigate("/");
    } catch (err) {
      setLoading(false);
      // Use the error message from the backend response
      setError(getErrorMessage(err)); 
    }
  };

  // ---------------------------------------------------------
  // SEND OTP
  // ---------------------------------------------------------
  const sendOtp = async () => {
    setError(null);
    if (!form.email) {
      setError("Enter your email");
      return;
    }

    try {
      setLoading(true);

      await api.post("http://localhost:5000/api/auth/forgot-password/send-otp", {
        email: form.email
      });

      setLoading(false);
      setStep(3);
    } catch (err) {
      setLoading(false);
      setError(getErrorMessage(err)); // Use the error message from the backend
    }
  };

  // ---------------------------------------------------------
  // RESET PASSWORD
  // ---------------------------------------------------------
  const resetPass = async () => {
    setError(null);

    if (!form.otp || !form.newPassword) {
      setError("Enter OTP & new password");
      return;
    }

    try {
      setLoading(true);

      await api.post("http://localhost:5000/api/auth/forgot-password/reset", {
        email: form.email,
        otp: form.otp,
        newPassword: form.newPassword
      });

      setLoading(false);
      setStep(1);
    } catch (err) {
      setLoading(false);
      setError(getErrorMessage(err)); // Use the error message from the backend
    }
  };

  // ---------------------------------------------------------
  // UI
  // ---------------------------------------------------------
  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: CARD }}>
      <div className="w-full max-w-md p-8 shadow-2xl rounded-xl" style={{ backgroundColor: BG, border: `1px solid ${BORDER}` }}>

        <h1 className="text-3xl font-extrabold text-center mb-6" style={{ color: TEXT }}>
          {step === 1 && "Welcome Back"}
          {step === 2 && "Forgot Password"}
          {step === 3 && "Reset Password"}
        </h1>

        {error && (
          <div className="p-3 mb-4 rounded-lg text-sm font-medium"
            style={{ backgroundColor: "#FEE2E2", color: "#EF4444", border: "1px solid #FCA5A5" }}>
            {error}
          </div>
        )}

        {/* ---------------------------------------------------------
            STEP 1 â€” LOGIN
        --------------------------------------------------------- */}
        {step === 1 && (
          <>
            <input name="email" type="email" placeholder="Email Address"
              onChange={handle} className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER, backgroundColor: CARD }} />

            <input name="password" type="password" placeholder="Password"
              onChange={handle} className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER, backgroundColor: CARD }} />

            <button onClick={loginNow}
              className="w-full p-3 mt-4 font-bold text-lg rounded-xl shadow-lg"
              style={{ backgroundColor: PRIMARY, color: BG }}>
              {loading ? "Please wait..." : "Login"}
            </button>

            <p className="text-center text-sm mt-4 cursor-pointer"
              style={{ color: PRIMARY }} onClick={() => setStep(2)}>
              Forgot Password?
            </p>

            <p className="text-center text-sm mt-6" style={{ color: SUBTLE }}>
              Don't have an account?
              <Link to="/auth/register" style={{ color: PRIMARY }} className="font-semibold ml-1">
                Register
              </Link>
            </p>
          </>
        )}

        {/* ---------------------------------------------------------
            STEP 2 â€” SEND OTP
        --------------------------------------------------------- */}
        {step === 2 && (
          <>
            <input name="email" type="email" placeholder="Enter your email"
              onChange={handle} className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER, backgroundColor: CARD }} />

            <button onClick={sendOtp}
              className="w-full p-3 mt-4 font-bold text-lg rounded-xl shadow-lg"
              style={{ backgroundColor: PRIMARY, color: BG }}>
              {loading ? "Please wait..." : "Send OTP"}
            </button>

            <p onClick={() => setStep(1)}
              className="text-center text-sm mt-4 cursor-pointer"
              style={{ color: SUBTLE }}>
              Back to Login
            </p>
          </>
        )}

        {/* ---------------------------------------------------------
            STEP 3 â€” RESET PASSWORD
        --------------------------------------------------------- */}
        {step === 3 && (
          <>
            <p className="text-sm mb-2" style={{ color: SUBTLE }}>
              OTP sent to <b style={{ color: TEXT }}>{form.email}</b>
            </p>

            <input name="otp" placeholder="Enter OTP"
              onChange={handle} className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER, backgroundColor: CARD }} />

            <input name="newPassword" type="password" placeholder="New Password"
              onChange={handle} className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER, backgroundColor: CARD }} />

            <button onClick={resetPass}
              className="w-full p-3 mt-4 font-bold text-lg rounded-xl shadow-lg"
              style={{ backgroundColor: PRIMARY, color: BG }}>
              {loading ? "Please wait..." : "Reset Password"}
            </button>

            <p onClick={() => setStep(1)}
              className="text-center text-sm mt-4 cursor-pointer" style={{ color: SUBTLE }}>
              Back to Login
            </p>
          </>
        )}

      </div>
    </div>
  );
}
