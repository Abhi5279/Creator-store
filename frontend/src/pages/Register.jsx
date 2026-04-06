// import React from "react";import { useState, useContext } from "react";
// import { registerUser } from "../services/authService";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Register() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "seller"
//   });
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const submit = async () => {
//     const res = await registerUser(form);
//     login(res.data);
//     navigate("/");
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 border rounded">
//       <h1 className="text-2xl font-bold mb-4">Register</h1>

//       <input
//         name="name"
//         placeholder="Name"
//         onChange={handleChange}
//         className="w-full p-2 border mb-3"
//       />

//       <input
//         name="email"
//         placeholder="Email"
//         onChange={handleChange}
//         className="w-full p-2 border mb-3"
//       />

//       <input
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={handleChange}
//         className="w-full p-2 border mb-3"
//       />

//       <button onClick={submit} className="w-full bg-black text-white p-2">
//         Register
//       </button>
//     </div>
//   );
// }



// import React, { useState, useContext } from "react";
// import { registerUser } from "../services/authService";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// // --- Theme Variables (Modern, Bright, Clean Style) ---
// const PRIMARY_ACCENT = "#3B82F6"; // Vibrant Blue/Indigo
// const BACKGROUND_COLOR = "#FFFFFF"; // Clean White
// const CARD_BG = "#F9FAFB"; // Very light gray/off-white for card background
// const TEXT_COLOR = "#1F2937"; // Deep Navy/Charcoal for Headings
// const SUBTLE_COLOR = "#6B7280"; // Muted Gray for Body Text
// const BORDER_COLOR = "#E5E7EB"; // Light Border

// export default function Register() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "seller" // Default role
//   });
//   const [errorMsg, setErrorMsg] = useState(null); 
//   const [loading, setLoading] = useState(false);

//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const submit = async () => {
//     setErrorMsg(null); 
//     setLoading(true);
    
//     // Simple client-side validation
//     if (!form.name || !form.email || !form.password) {
//         setErrorMsg("Please fill in all required fields.");
//         setLoading(false);
//         return;
//     }

//     try {
//       const res = await registerUser(form);
//       setLoading(false);

//       const userData = {
//         id: res.data._id,
//         name: res.data.name,
//         email: res.data.email,
//         role: res.data.role,
//         credits: res.data.credits,
//         token: res.data.token,
//       };

//       // 🟢 STORE EVERYTHING IN LOCAL STORAGE (Preserving existing logic)
//       localStorage.setItem("user", JSON.stringify(userData));
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("credits", res.data.credits);
//       localStorage.setItem("role", res.data.role);

//       // 🟢 Update AuthContext
//       login(userData);

//       navigate("/");
//     } catch (err) {
//       setLoading(false);
//       console.log("REGISTER ERROR:", err);
//       // Display error message in the UI
//       setErrorMsg(err.response?.data?.message || "Registration failed. Email might already be in use.");
//     }
//   };

//   return (
//     <div 
//       className="min-h-screen flex items-center justify-center p-4"
//       style={{ backgroundColor: CARD_BG }}
//     >
//       <div 
//         className="w-full max-w-md p-8 shadow-2xl rounded-xl"
//         style={{ backgroundColor: BACKGROUND_COLOR, border: `1px solid ${BORDER_COLOR}` }}
//       >
//         <h1 className="text-3xl font-extrabold text-center mb-6" style={{ color: TEXT_COLOR }}>
//           Join the CreatorStore
//         </h1>

//         {/* Dynamic Error Message Box */}
//         {errorMsg && (
//           <div 
//             className="p-3 mb-4 rounded-lg font-medium text-sm"
//             style={{ backgroundColor: '#FEE2E2', color: '#EF4444', border: `1px solid #FCA5A5` }}
//           >
//             {errorMsg}
//           </div>
//         )}

//         <div className="space-y-4">
//           <input
//             name="name"
//             placeholder="Full Name"
//             onChange={handleChange}
//             className="w-full p-3 rounded-lg border focus:outline-none transition duration-200"
//             style={{ 
//                 borderColor: BORDER_COLOR, 
//                 backgroundColor: CARD_BG,
//                 color: TEXT_COLOR,
//                 '--tw-ring-color': PRIMARY_ACCENT 
//             }}
//           />
          
//           <input
//             name="email"
//             type="email"
//             placeholder="Email Address"
//             onChange={handleChange}
//             className="w-full p-3 rounded-lg border focus:outline-none transition duration-200"
//             style={{ 
//                 borderColor: BORDER_COLOR, 
//                 backgroundColor: CARD_BG,
//                 color: TEXT_COLOR,
//                 '--tw-ring-color': PRIMARY_ACCENT 
//             }}
//           />

//           <input
//             name="password"
//             type="password"
//             placeholder="Password (min 6 characters)"
//             onChange={handleChange}
//             className="w-full p-3 rounded-lg border focus:outline-none transition duration-200"
//             style={{ 
//                 borderColor: BORDER_COLOR, 
//                 backgroundColor: CARD_BG,
//                 color: TEXT_COLOR,
//                 '--tw-ring-color': PRIMARY_ACCENT
//             }}
//           />
          
          
//         </div>

//         <button 
//           onClick={submit} 
//           disabled={loading}
//           className={`w-full p-3 mt-8 font-bold text-lg rounded-xl transition duration-300 transform hover:scale-[1.01] shadow-lg`}
//           style={{ 
//             backgroundColor: loading ? SUBTLE_COLOR : PRIMARY_ACCENT, 
//             color: BACKGROUND_COLOR,
//             boxShadow: loading ? 'none' : `0 4px 15px ${PRIMARY_ACCENT}50`
//           }}
//         >
//           {loading ? "Registering..." : "Register Account"}
//         </button>

//         <p className="text-center text-sm mt-6" style={{ color: SUBTLE_COLOR }}>
//             Already have an account? 
//             <Link to="/auth/login" className="font-semibold ml-1" style={{ color: PRIMARY_ACCENT }}>
//                 Log in here
//             </Link>
//         </p>
//       </div>
//     </div>
//   );
// }




import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const PRIMARY_ACCENT = "#3B82F6";
const CARD_BG = "#F9FAFB";
const BACKGROUND_COLOR = "#FFFFFF";
const TEXT_COLOR = "#1F2937";
const SUBTLE_COLOR = "#6B7280";
const BORDER_COLOR = "#E5E7EB";

export default function Register() {
  const [step, setStep] = useState(1); // 1 = send OTP, 2 = verify OTP
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    otp: ""
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ------------------------------
  // SEND OTP
  // ------------------------------
  const sendOtp = async () => {
    setErrorMsg(null);
    if (!form.email || !form.name || !form.password) {
      setErrorMsg("All fields required to send OTP.");
      return;
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/auth/send-otp", {
        email: form.email,
        name: form.name
      });
      setLoading(false);
      setStep(2); // OTP Screen
    } catch (err) {
      setLoading(false);
      setErrorMsg(err.response?.data?.message || "Failed to send OTP.");
    }
  };

  // ------------------------------
  // REGISTER AFTER OTP
  // ------------------------------
  const register = async () => {
    setErrorMsg(null);
    if (!form.otp) {
      setErrorMsg("Enter the OTP you received.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        otp: form.otp,
        role: "seller"
      });

      setLoading(false);

      const data = res.data;

      const userData = {
        id: data.user._id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        credits: data.user.credits,
        token: data.token,
      };

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", data.token);
      login(userData);

      navigate("/");
    } catch (err) {
      setLoading(false);
      setErrorMsg(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: CARD_BG }}
    >
      <div
        className="w-full max-w-md p-8 shadow-2xl rounded-xl"
        style={{ backgroundColor: BACKGROUND_COLOR, border: `1px solid ${BORDER_COLOR}` }}
      >
        <h1 className="text-3xl font-extrabold text-center mb-6" style={{ color: TEXT_COLOR }}>
          Join CreatorStore
        </h1>

        {/* Error Message */}
        {errorMsg && (
          <div
            className="p-3 mb-4 rounded-lg font-medium text-sm"
            style={{ backgroundColor: '#FEE2E2', color: '#EF4444', border: `1px solid #FCA5A5` }}
          >
            {errorMsg}
          </div>
        )}

        {/* STEP 1 : SEND OTP */}
        {step === 1 && (
          <>
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER_COLOR, backgroundColor: CARD_BG, color: TEXT_COLOR }}
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER_COLOR, backgroundColor: CARD_BG, color: TEXT_COLOR }}
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER_COLOR, backgroundColor: CARD_BG, color: TEXT_COLOR }}
            />

            <button
              onClick={sendOtp}
              disabled={loading}
              className="w-full p-3 mt-4 font-bold text-lg rounded-xl"
              style={{
                backgroundColor: PRIMARY_ACCENT,
                color: BACKGROUND_COLOR
              }}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </>
        )}

        {/* STEP 2 : VERIFY OTP */}
        {step === 2 && (
          <>
            <p className="text-sm mb-2" style={{ color: SUBTLE_COLOR }}>
              OTP sent to <strong>{form.email}</strong>
            </p>

            <input
              name="otp"
              placeholder="Enter OTP"
              onChange={handleChange}
              className="w-full p-3 rounded-lg border mb-4"
              style={{ borderColor: BORDER_COLOR, backgroundColor: CARD_BG, color: TEXT_COLOR }}
            />

            <button
              onClick={register}
              disabled={loading}
              className="w-full p-3 font-bold text-lg rounded-xl"
              style={{
                backgroundColor: PRIMARY_ACCENT,
                color: BACKGROUND_COLOR
              }}
            >
              {loading ? "Verifying..." : "Verify & Register"}
            </button>

            <button
              onClick={() => setStep(1)}
              className="w-full text-sm mt-4 underline"
              style={{ color: PRIMARY_ACCENT }}
            >
              Change Email
            </button>
          </>
        )}

        <p className="text-center text-sm mt-6" style={{ color: SUBTLE_COLOR }}>
          Already have an account?
          <Link to="/auth/login" className="font-semibold ml-1" style={{ color: PRIMARY_ACCENT }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
