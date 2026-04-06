// // import React from "react";
// // import { Link } from "react-router-dom";

// // export default function ProductCard({ product }) {
// //   return (
// //     <Link
// //       to={`/product/${product._id}`}
// //       className="border rounded-lg p-3 shadow hover:scale-105 transition block"
// //     >
// //       <img
// //         src={product.fileUrl}
// //         alt={product.title}
// //         className="w-full h-48 object-cover rounded"
// //       />
// //       <h2 className="font-semibold mt-2">{product.title}</h2>
// //       <p className="text-gray-600 text-sm">₹{product.price}</p>
// //     </Link>
// //   );
// // }


// import React from "react";
// import { Link } from "react-router-dom";

// export default function ProductCard({ product }) {
//   const url = product.fileUrl;
//   const type = product.type; // "image" / "video" / "audio"

//   return (
//     <Link
//       to={`/product/${product._id}`}
//       className="block bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition"
//     >
//       {/* Media Preview */}
//       <div className="w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden">

//         {type === "image" ? (
//           <img src={url} className="w-full h-full object-cover" />
//         ) : type === "video" ? (
//           <video
//             src={url}
//             className="w-full h-full object-cover"
//             muted
//             autoPlay
//             loop
//           />
//         ) : type === "audio" ? (
//           <div className="p-4 text-center">
//             <p className="font-medium">🎵 Audio File</p>
//             <audio controls src={url} className="mt-2 w-full"></audio>
//           </div>
//         ) : (
//           <p className="p-4 text-center">File</p>
//         )}

//       </div>

//       {/* Title */}
//       <div className="p-3">
//         <h3 className="font-semibold truncate">{product.title}</h3>
//         <p className="text-sm text-gray-600">{product.price} Credits</p>
//       </div>
//     </Link>
//   );
// }





// import React from "react";
// import { Link } from "react-router-dom";

// // --- Theme Variables (Deep Midnight Blue & Rich Gold) ---
// const PRIMARY_ACCENT = "#D4AF37"; // Rich Gold/Bronze
// const BACKGROUND_COLOR = "#0A1128"; // Deep Midnight Blue
// const CARD_BG = "#151C33"; // Slightly lighter blue for card background
// const TEXT_COLOR = "#F0F0F0"; // Off-White
// const SUBTLE_COLOR = "#707890"; // Muted text for details

// export default function ProductCard({ product }) {
//   const url = product.fileUrl;
//   const type = product.type; // "image" / "video" / "audio"

//   // Elegant Hover Effect Class: Subtle lift and soft gold border
//   const elegantHoverClass = "transform hover:translate-y-[-2px] hover:shadow-2xl transition duration-300";

//   return (
//     <Link
//       to={`/product/${product._id}`}
//       // Main Card Style: Dark background, border, elegant hover
//       className={`block relative overflow-hidden rounded-lg shadow-xl ${elegantHoverClass}`}
//       style={{ 
//         backgroundColor: CARD_BG, 
//         border: `1px solid #303750`, // Subtle border
//         color: TEXT_COLOR,
//         // Soft focus glow on hover (replaces harsh neon shadow)
//         boxShadow: `0 4px 6px rgba(0, 0, 0, 0.4)`,
//         outline: 'none', // Remove default focus outline
//       }}
//     >
//       {/* Soft Gold Border Highlight on Hover */}
//       <div 
//         className="absolute inset-0 border-2 rounded-lg opacity-0 transition duration-300"
//         style={{ borderColor: PRIMARY_ACCENT, pointerEvents: 'none' }}
//         aria-hidden="true"
//       />
      
//       {/* 1. Media Preview Area */}
//       <div className="w-full h-48 flex items-center justify-center overflow-hidden relative">

//         {type === "image" && (
//           <img 
//             src={url} 
//             alt={product.title} 
//             className="w-full h-full object-cover transition duration-500 opacity-90 hover:opacity-100" 
//           />
//         )}

//         {type === "video" && (
//           <div className="w-full h-full relative">
//             <video
//               src={url}
//               className="w-full h-full object-cover opacity-90"
//               muted
//               autoPlay
//               loop
//               playsInline
//             />
//             {/* Elegant Play Icon Overlay */}
//             <div className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/20 transition duration-300">
//                 <div 
//                     className="p-3 rounded-full border-2 text-xl"
//                     style={{ borderColor: PRIMARY_ACCENT, color: PRIMARY_ACCENT }}
//                 >
//                     ▶
//                 </div>
//             </div>
//           </div>
//         )}

//         {type === "audio" && (
//           <div className="p-4 text-center w-full h-full flex flex-col justify-center items-center" style={{ backgroundColor: BACKGROUND_COLOR }}>
//             <p className="text-4xl mb-3" style={{ color: PRIMARY_ACCENT }}>👑</p>
//             <p className="font-medium text-lg" style={{ color: TEXT_COLOR }}>Exclusive Audio</p>
//             <p className="text-sm" style={{ color: SUBTLE_COLOR }}>Preview available</p>
//           </div>
//         )}
        
//         {/* Fallback for other file types */}
//         {!['image', 'video', 'audio'].includes(type) && (
//             <div className="p-4 text-center w-full h-full flex flex-col justify-center items-center" style={{ backgroundColor: BACKGROUND_COLOR }}>
//                 <p className="text-4xl mb-3" style={{ color: PRIMARY_ACCENT }}>📜</p>
//                 <p className="text-lg" style={{ color: TEXT_COLOR }}>Premium Asset File</p>
//                 <p className="text-sm" style={{ color: SUBTLE_COLOR }}>View Details</p>
//             </div>
//         )}

//       </div>

//       {/* 2. Title and Price */}
//       <div className="p-4 border-t" style={{ borderColor: '#303750' }}>
//         <h3 className="font-bold truncate text-lg" style={{ color: TEXT_COLOR }}>
//             {product.title || 'Untitled Exclusive Asset'}
//         </h3>
//         <p className="text-md font-semibold mt-1" style={{ color: PRIMARY_ACCENT }}>
//             {product.price} Credits
//         </p>
//       </div>
//     </Link>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";
import { COLORS, SHADOWS, RADIUS } from "../utils/designConstants";

export default function ProductCard({ product }) {
  const url = product.fileUrl;
  const type = product.type; // "image" / "video" / "audio"
  const creator = product.user?.name || product.user?.email || "Creator";

  return (
    <Link
      to={`/product/${product._id}`}
      className="block relative overflow-hidden rounded-xl transition-all duration-300 group"
      style={{ 
        backgroundColor: COLORS.cardBg, 
        border: `1px solid ${COLORS.border}`, 
        boxShadow: SHADOWS.card,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = SHADOWS.cardHover;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = SHADOWS.card;
      }}
    >
      {/* Media Preview Area */}
      <div 
        className="w-full h-52 flex items-center justify-center overflow-hidden relative"
        style={{ backgroundColor: COLORS.background }}
      >
        {type === "image" && (
          <img 
            src={url} 
            alt={product.title} 
            className="w-full h-full object-cover transition duration-300 group-hover:scale-105" 
          />
        )}

        {type === "video" && (
          <div className="w-full h-full relative">
            <video
              src={url}
              className="w-full h-full object-cover"
              muted
              autoPlay
              loop
              playsInline
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition duration-300">
              <div 
                className="w-12 h-12 flex items-center justify-center rounded-full text-lg font-bold"
                style={{ backgroundColor: COLORS.primary, color: COLORS.cardBg }}
              >
                ▶
              </div>
            </div>
          </div>
        )}

        {type === "audio" && (
          <div className="p-6 text-center w-full h-full flex flex-col justify-center items-center">
            <div 
              className="w-16 h-16 flex items-center justify-center rounded-full mb-3 text-2xl"
              style={{ backgroundColor: `${COLORS.secondary}20`, color: COLORS.secondary }}
            >
              🎵
            </div>
            <p className="font-semibold text-base" style={{ color: COLORS.textMain }}>Audio Asset</p>
            <p className="text-sm mt-1" style={{ color: COLORS.textSecondary }}>Click for Details</p>
          </div>
        )}
        
        {!['image', 'video', 'audio'].includes(type) && (
          <div className="p-6 text-center w-full h-full flex flex-col justify-center items-center">
            <div 
              className="w-16 h-16 flex items-center justify-center rounded-full mb-3 text-2xl"
              style={{ backgroundColor: `${COLORS.primary}20`, color: COLORS.primary }}
            >
              📦
            </div>
            <p className="font-semibold text-base" style={{ color: COLORS.textMain }}>Digital File</p>
            <p className="text-sm mt-1" style={{ color: COLORS.textSecondary }}>View Details</p>
          </div>
        )}

        {/* Type Badge */}
        <div 
          className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold uppercase backdrop-blur-sm"
          style={{ 
            backgroundColor: `${COLORS.primary}90`,
            color: COLORS.cardBg 
          }}
        >
          {type || 'Asset'}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 
          className="font-bold text-base mb-1 truncate"
          style={{ color: COLORS.textMain }}
        >
          {product.title || 'Untitled Asset'}
        </h3>
        
        <p 
          className="text-xs mb-3 truncate"
          style={{ color: COLORS.textSecondary }}
        >
          by {creator}
        </p>

        <div className="flex items-center justify-between">
          <span 
            className="text-lg font-bold"
            style={{ color: COLORS.primary }}
          >
            {product.price} Credits
          </span>
          
          <button
            className="px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300"
            style={{
              backgroundColor: `${COLORS.secondary}15`,
              color: COLORS.secondary,
              border: `1px solid ${COLORS.secondary}40`
            }}
            onClick={(e) => e.preventDefault()}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = COLORS.secondary;
              e.target.style.color = COLORS.cardBg;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = `${COLORS.secondary}15`;
              e.target.style.color = COLORS.secondary;
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}



