// import React, { useState } from "react";

// export default function FakeRazorpay({ amount, onSuccess, onClose }) {
//   const [upiId, setUpiId] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);

//   function handlePay() {
//     if (!upiId.includes("@")) {
//       alert("Enter valid UPI ID");
//       return;
//     }

//     setLoading(true);

//     setTimeout(() => {
//       setLoading(false);
//       setShowSuccess(true);

//       setTimeout(() => {
//         onSuccess();  // callback to add credits
//         onClose();
//       }, 1500);

//     }, 2000);
//   }

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
//       <div className="bg-white w-[350px] rounded-xl shadow-lg p-5 animate-fadeIn">

//         <h2 className="text-lg font-bold mb-2">Razorpay - Secure Payment</h2>
//         <p className="text-sm text-gray-600">Redirecting to UPI payment...</p>

//         <div className="mt-4 border rounded-lg p-4">
//           <p className="font-semibold text-gray-700">Pay: ₹{amount}</p>
//           <p className="text-sm text-gray-500">Merchant: CreatorStore</p>

//           <img 
//             src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=fake-payment"
//             alt="Fake QR"
//             className="w-full mt-3 rounded-md"
//           />

//           <div className="mt-3">
//             <label className="text-sm font-medium">Or Enter UPI ID</label>
//             <input
//               placeholder="example@upi"
//               className="border w-full px-3 py-2 mt-1 rounded-lg"
//               value={upiId}
//               onChange={(e) => setUpiId(e.target.value)}
//             />
//           </div>

//           <button
//             onClick={handlePay}
//             className="bg-blue-600 w-full text-white py-2 rounded-lg mt-4"
//           >
//             {loading ? "Processing..." : `Pay ₹${amount}`}
//           </button>

//           {showSuccess && (
//             <div className="text-green-600 text-center mt-3 font-semibold">
//               Payment Successful!
//             </div>
//           )}
//         </div>

//         <button
//           onClick={onClose}
//           className="mt-3 text-center w-full text-sm text-gray-500"
//         >
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";

// --- Theme Variables ---
const PRIMARY_ACCENT = "#3B82F6"; 
const BACKGROUND_COLOR = "#FFFFFF"; 
const TEXT_COLOR = "#1F2937";
const SUCCESS_COLOR = "#10B981";
const BORDER_COLOR = "#E5E7EB";
const SUBTLE_COLOR = "#6B7280"; // ADDED (missing in your file)

export default function FakeRazorpay({ amount, onSuccess, onClose }) {
  const [upiId, setUpiId] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  function handlePay() {
    setErrorMsg(null);
    if (!upiId.includes("@") || upiId.trim().length < 5) {
      setErrorMsg("Please enter a valid UPI ID (e.g., example@bank).");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);

      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1500);
    }, 2000);
  }

  // SUCCESS SCREEN
  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
        <div 
          className="bg-white w-[350px] rounded-xl shadow-2xl p-8 text-center animate-fade-in"
          style={{ backgroundColor: BACKGROUND_COLOR }}
        >
          <div 
            className="mx-auto h-16 w-16 flex items-center justify-center rounded-full mb-4"
            style={{ backgroundColor: SUCCESS_COLOR }}
          >
            <span className="text-3xl text-white">✓</span>
          </div>

          <h2 className="text-2xl font-extrabold mb-2" style={{ color: TEXT_COLOR }}>
            Payment Confirmed
          </h2>

          <p className="text-lg font-semibold mb-6" style={{ color: SUBTLE_COLOR }}>
            ₹{amount} successfully paid to CreatorStore.
          </p>

          <button
            onClick={onClose}
            className="w-full py-3 font-bold rounded-lg transition duration-200"
            style={{ backgroundColor: SUCCESS_COLOR, color: BACKGROUND_COLOR }}
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  // PAYMENT SCREEN
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div 
        className="w-[380px] rounded-xl shadow-2xl p-6 animate-fade-in"
        style={{ backgroundColor: BACKGROUND_COLOR, color: TEXT_COLOR }}
      >
        
        {/* Header */}
        <div 
          className="flex justify-between items-center border-b pb-3 mb-4"
          style={{ borderColor: BORDER_COLOR }}
        >
          <h2 className="text-xl font-bold" style={{ color: TEXT_COLOR }}>
            Secure Payment
          </h2>
          <p className="text-xs font-semibold" style={{ color: SUBTLE_COLOR }}>
            Powered by Razorpay 
          </p>
        </div>

        {/* Payment Details */}
        <div 
          className="border rounded-lg p-5 mb-4"
          style={{ borderColor: BORDER_COLOR, backgroundColor: "#F0F4FF" }}
        >
          <p className="text-sm font-medium" style={{ color: TEXT_COLOR }}>
            You are paying:
          </p>
          <p className="text-4xl font-extrabold mt-1" style={{ color: TEXT_COLOR }}>
            ₹{amount}
          </p>
          <p className="text-xs mt-2" style={{ color: SUBTLE_COLOR }}>
            To: CreatorStore (Fake Merchant ID)
          </p>
        </div>

        {/* QR + UPI Section */}
        <div className="space-y-4">

          {/* QR Code */}
          <div className="text-center">
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=fake-creatorstore-payment"
              alt="Fake Payment QR"
              className="w-40 h-40 mx-auto rounded-lg border-2 p-1"
              style={{ borderColor: PRIMARY_ACCENT }}
            />
            <p className="text-sm mt-2 font-semibold" style={{ color: TEXT_COLOR }}>
              Scan & Pay via any UPI App
            </p>
          </div>

          {/* Divider */}
          <div className="relative text-center">
            <hr style={{ borderColor: BORDER_COLOR }} />
            <span 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-2 text-sm font-semibold"
              style={{ backgroundColor: BACKGROUND_COLOR, color: SUBTLE_COLOR }}
            >
              OR
            </span>
          </div>

          {/* UPI Input */}
          <div>
            <label className="text-sm font-medium mb-1 block" style={{ color: TEXT_COLOR }}>
              Enter UPI ID / VPA
            </label>

            <input
              placeholder="e.g., yourname@bank"
              className="border w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-300 transition duration-200"
              style={{ borderColor: BORDER_COLOR, color: TEXT_COLOR }}
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              disabled={loading}
            />

            {errorMsg && (
              <p className="text-xs mt-1 font-medium" style={{ color: "#EF4444" }}>
                {errorMsg}
              </p>
            )}
          </div>

          {/* Pay Button */}
          <button
            onClick={handlePay}
            className="w-full text-white py-3 font-bold rounded-lg transition duration-300 hover:shadow-lg"
            style={{ backgroundColor: loading ? SUBTLE_COLOR : PRIMARY_ACCENT }}
            disabled={loading}
          >
            {loading ? "Waiting for Payment Confirmation..." : "Send Payment Request"}
          </button>

          {/* Cancel */}
          <button
            onClick={onClose}
            className="mt-2 text-center w-full text-sm font-medium transition duration-200 hover:opacity-75"
            style={{ color: SUBTLE_COLOR }}
            disabled={loading}
          >
            Cancel Payment
          </button>

        </div>
      </div>
    </div>
  );
}
