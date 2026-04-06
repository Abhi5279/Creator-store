// import React, { useState, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import FakeRazorpay from "../components/FakeRazorpay";
// import { addCreditsAPI } from "../services/creditService";

// const PACKS = [
//   { amount: 100, credits: 100 },
//   { amount: 500, credits: 500 },
//   { amount: 1000, credits: 1000 },
// ];

// export default function BuyCredits() {
//   const { user, setUser } = useContext(AuthContext);
//   const [selected, setSelected] = useState(null);
//   const [showFakeRazor, setShowFakeRazor] = useState(false);

//   function handlePurchase() {
//     if (!selected) return alert("Select a pack first");
//     setShowFakeRazor(true);
//   }

//   // 🔥 This function runs AFTER fake Razorpay payment success
//   async function handleSuccess() {
//     try {
//       const token = localStorage.getItem("token");

//       // 1️⃣ Update credits in backend database
//       const res = await addCreditsAPI(selected.credits, token);
//       const updatedCredits = res.data.credits;

//       // 2️⃣ Update in React Context
//       setUser((prev) => {
//         if (!prev) return prev;
//         const updatedUser = { ...prev, credits: updatedCredits };

//         // 3️⃣ Sync with localStorage
//         localStorage.setItem("user", JSON.stringify(updatedUser));
//         localStorage.setItem("credits", updatedCredits);

//         return updatedUser;
//       });

//       alert(`Credits added successfully: ${selected.credits}`);

//     } catch (err) {
//       console.log("Backend credit update failed:", err);
//       alert("Failed to update credits in backend");
//     }
//   }

//   return (
//     <div className="p-6 max-w-lg mx-auto">
//       <h1 className="font-bold text-2xl mb-4 text-[#6C63FF]">Buy Credits</h1>

//       <div className="space-y-3">
//         {PACKS.map((p) => (
//           <button
//             key={p.amount}
//             onClick={() => setSelected(p)}
//             className={`w-full py-3 rounded-lg border text-lg ${
//               selected?.amount === p.amount
//                 ? "bg-[#6C63FF] text-white"
//                 : "bg-gray-100 text-gray-800"
//             }`}
//           >
//             ₹{p.amount} → {p.credits} credits
//           </button>
//         ))}
//       </div>

//       {selected && (
//         <button
//           onClick={handlePurchase}
//           className="bg-black text-white w-full py-3 mt-5 rounded-lg text-lg"
//         >
//           Pay with Razorpay 
//         </button>
//       )}

//       {/* Fake Razorpay Popup */}
//       {showFakeRazor && (
//         <FakeRazorpay
//           amount={selected.amount}
//           onSuccess={handleSuccess}
//           onClose={() => setShowFakeRazor(false)}
//         />
//       )}
//     </div>
//   );
// }




import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import FakeRazorpay from "../components/Razorpay";
import { addCreditsAPI } from "../services/creditService";

// Theme
const PRIMARY = "#3B82F6";
const TEXT = "#1F2937";
const SUBTLE = "#6B7280";
const CARD_BG = "#FFFFFF";
const BORDER = "#E5E7EB";
const PAGE_BG = "#F3F4F6";

const PACKS = [
  { amount: 100, credits: 100 },
  { amount: 500, credits: 500 },
  { amount: 1000, credits: 1000 },
];

export default function BuyCredits() {
  const { user, setUser } = useContext(AuthContext);
  const [selected, setSelected] = useState(null);
  const [showFakeRazor, setShowFakeRazor] = useState(false);

  function handlePurchase() {
    if (!selected) return alert("Select a pack first");
    setShowFakeRazor(true);
  }

  async function handleSuccess() {
    try {
      const token = localStorage.getItem("token");
      const res = await addCreditsAPI(selected.credits, token);
      const updatedCredits = res.data.credits;

      setUser((prev) => {
        if (!prev) return prev;

        const updated = { ...prev, credits: updatedCredits };
        localStorage.setItem("user", JSON.stringify(updated));
        localStorage.setItem("credits", updatedCredits);
        return updated;
      });

      alert(`Credits added successfully: ${selected.credits}`);
    } catch (err) {
      console.log("Backend credit update failed:", err);
      alert("Failed to update credits");
    }
  }

  return (
    <div
      className="min-h-screen p-8"
      style={{ backgroundColor: PAGE_BG }}
    >

      {/* Hero Section */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1
          className="font-extrabold text-4xl mb-3"
          style={{ color: TEXT }}
        >
          Top-Up Your Royalty Credits
        </h1>

        <p className="text-lg" style={{ color: SUBTLE }}>
          Your balance:
          <span className="font-bold ml-1" style={{ color: PRIMARY }}>
            {user?.credits || 0} credits
          </span>
        </p>
      </div>

      {/* Packs Section */}
      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {PACKS.map((p) => (
          <button
            key={p.amount}
            onClick={() => setSelected(p)}
            className={`rounded-xl border-2 py-10 px-4 shadow-md transition transform hover:scale-[1.03] ${
              selected?.amount === p.amount
                ? "shadow-xl"
                : ""
            }`}
            style={{
              backgroundColor: CARD_BG,
              borderColor:
                selected?.amount === p.amount ? PRIMARY : BORDER,
            }}
          >
            <p
              className="text-xl font-semibold mb-2"
              style={{ color: SUBTLE }}
            >
              Get
            </p>

            <p
              className="text-5xl font-extrabold mb-3"
              style={{ color: TEXT }}
            >
              {p.credits}
            </p>

            <p
              className="text-lg font-medium"
              style={{ color: PRIMARY }}
            >
              ₹{p.amount}
            </p>
          </button>
        ))}

      </div>

      {/* Checkout Button */}
      {selected && (
        <div className="max-w-3xl mx-auto mt-10">
          <button
            onClick={handlePurchase}
            className="w-full py-4 text-lg font-bold rounded-xl shadow-xl transition transform hover:scale-[1.01]"
            style={{
              backgroundColor: PRIMARY,
              color: CARD_BG,
              boxShadow: `0 4px 20px ${PRIMARY}50`,
            }}
          >
            Pay ₹{selected.amount} with Razorpay
          </button>
        </div>
      )}

      {/* Fake Razorpay Popup */}
      {showFakeRazor && (
        <FakeRazorpay
          amount={selected.amount}
          onSuccess={handleSuccess}
          onClose={() => setShowFakeRazor(false)}
        />
      )}

      {/* Footer */}
      <div
        className="text-center mt-16 text-sm"
        style={{ color: SUBTLE }}
      >
        <p>Credits help you unlock downloads and premium features.</p>
        <p className="mt-1">All payments are secure and encrypted.</p>
      </div>
    </div>
  );
}


