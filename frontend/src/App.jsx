import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UploadProduct from "./pages/UploadProduct";
import CreateProduct from "./pages/CreateProduct";
import ProductPage from "./pages/ProductPage";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import Navbar from "./components/Navbar";
import BuyCredits from "./pages/BuyCredits";
import Wishlist from "./pages/Wishlist";
import ChatBot from "./components/ChatBot";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/upload" element={<UploadProduct />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/search" element={<Search />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/buy-credits" element={<BuyCredits />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    <ChatBot />
    </BrowserRouter>
  );
}

export default App;


// import React, { useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import UploadProduct from "./pages/UploadProduct";
// import CreateProduct from "./pages/CreateProduct";
// import ProductPage from "./pages/ProductPage";
// import Profile from "./pages/Profile";
// import Search from "./pages/Search";
// import Navbar from "./components/Navbar";
// import BuyCredits from "./pages/BuyCredits";
// import Wishlist from "./pages/Wishlist";

// function App() {
//   const [isChatOpen, setIsChatOpen] = useState(false);

//   return (
//     <>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/product/:id" element={<ProductPage />} />
//           <Route path="/upload" element={<UploadProduct />} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/search" element={<Search />} />
//           <Route path="/auth/login" element={<Login />} />
//           <Route path="/auth/register" element={<Register />} />
//           <Route path="/buy-credits" element={<BuyCredits />} />
//           <Route path="/wishlist" element={<Wishlist />} />
//         </Routes>
//       </BrowserRouter>

//       {/* ---------- CHAT TOGGLE BUTTON ---------- */}
//       {!isChatOpen && (
//         <button
//           onClick={() => setIsChatOpen(true)}
//           style={{
//             position: "fixed",
//             bottom: "20px",
//             right: "20px",
//             background: "#3B82F6",
//             color: "white",
//             borderRadius: "50%",
//             width: "60px",
//             height: "60px",
//             border: "none",
//             cursor: "pointer",
//             fontSize: "16px",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
//           }}
//         >
//           Chat
//         </button>
//       )}

//       {/* ---------- CHAT BOX UI ---------- */}
//       {isChatOpen && (
//         <div
//           style={{
//             position: "fixed",
//             bottom: "20px",
//             right: "20px",
//             width: "480px",
//             height: "520px",
//             background: "#ffffff",
//             borderRadius: "22px",
//             boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
//             overflow: "hidden",
//             border: "1px solid #e5e7eb",
//             display: "flex",
//             flexDirection: "column"
//           }}
//         >
//           {/* HEADER */}
//           <div
//             style={{
//               width: "100%",
//               padding: "12px",
//               background: "rgba(59, 130, 246, 0.85)",
//               backdropFilter: "blur(8px)",
//               color: "white",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               fontWeight: "600",
//               fontSize: "15px",
//               borderBottom: "1px solid rgba(255,255,255,0.25)",
//             }}
//           >
//             <span>Creator Store Chat</span>

//             <button
//               onClick={() => setIsChatOpen(false)}
//               style={{
//                 background: "white",
//                 color: "#3B82F6",
//                 border: "none",
//                 padding: "5px 10px",
//                 borderRadius: "6px",
//                 cursor: "pointer",
//                 fontWeight: "bold",
//               }}
//             >
//               X
//             </button>
//           </div>

//           {/* IFRAME (Chatbot) */}
//           <iframe
//             src="https://creator-store-chat.vercel.app/"
//             style={{
//               width: "100%",
//               height: "100%",
//               border: "none",
//               transform: "scale(0.92)",
//               transformOrigin: "top center",
//             }}
//           />
//         </div>
//       )}
//     </>
//   );
// }

// export default App;
