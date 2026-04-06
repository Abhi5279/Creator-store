// // import React, { useEffect, useState } from "react";
// // import { getAllProducts } from "../services/productService";
// // import ProductCard from "../components/ProductCard";
// // import Hero from "../components/Hero";

// // export default function Home() {
// //   const [products, setProducts] = useState([]);

// //   useEffect(() => {
// //     getAllProducts().then((res) => {
// //       setProducts(res.data);
// //     });
// //   }, []);

// //   return (
// //     <div>
// //       {/* Full-width hero */}
// //       <Hero />

// //       {/* Product Grid */}
// //       <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
// //         {products.map((p) => (
// //           <ProductCard key={p._id} product={p} />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }



// import React, { useEffect, useState } from "react";
// import { getAllProducts } from "../services/productService";
// import ProductCard from "../components/ProductCard";
// import Hero from "../components/Hero";

// // --- Theme Variables (Charcoal & Electric Yellow/Lime) ---
// const PRIMARY_ACCENT = "#E9FF70"; // Electric Yellow/Lime
// const BACKGROUND_COLOR = "#1A1A2E"; // Deep Charcoal Gray
// const TEXT_COLOR = "#FFFFFF"; // Pure White

// export default function Home() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     // Original data fetching logic - UNCHANGED
//     getAllProducts().then((res) => {
//       setProducts(res.data);
//     });
//   }, []);

//   // Section Header for the unified grid
//   const SectionHeader = ({ title }) => (
//     <h2
//       className={`text-4xl sm:text-5xl font-extrabold text-center pt-16 pb-10 uppercase tracking-wider`}
//       style={{ color: PRIMARY_ACCENT, textShadow: `0 0 15px ${PRIMARY_ACCENT}80` }}
//     >
//       {title}
//     </h2>
//   );

//   // --- Final Return Structure ---
//   return (
//     <div
//       className="min-h-screen"
//       style={{
//         backgroundColor: BACKGROUND_COLOR,
//         color: TEXT_COLOR,
//       }}
//     >
//       {/* 1. Hero Section (Assuming this handles its own elegant styling) */}
//       <Hero />
      
//       {/* 2. Unified Product Marketplace Section */}
//       <section id="marketplace" className="container mx-auto px-4 py-12">
//         <SectionHeader title="✨ Premium AI Marketplace" />

//         {/* Product Grid - High-density, elegant card design */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
//           {products.length > 0 ? (
//             products.map((p) => (
//               <div 
//                 key={p._id} 
//                 className="group relative" // Wrapper for advanced hover effect
//               >
//                 {/* Background Glow Effect (only visible on hover/focus) */}
//                 <div 
//                   className="absolute inset-0 bg-gray-800 rounded-xl transition duration-500 opacity-0 group-hover:opacity-100"
//                   style={{ boxShadow: `0 0 30px ${PRIMARY_ACCENT}50` }}
//                 ></div>
                
//                 {/* Product Card Container (Floating above the glow) */}
//                 <ProductCard 
//                   product={p} 
//                   // Elegant, defined card style with slight lift on hover
//                   className="relative transform hover:-translate-y-1 transition duration-500 shadow-2xl rounded-xl bg-gray-800 border border-gray-700 p-4 h-full"
//                 />
//               </div>
//             ))
//           ) : (
//             <p className="col-span-full text-center text-gray-400 py-20 text-xl">Loading premium assets...</p>
//           )}
//         </div>
        
//         {/* Call to Action (Optional) */}
//         <div className="text-center mt-16">
//           <button 
//             className="py-3 px-10 rounded-full font-bold text-lg transition duration-300 transform hover:scale-105" 
//             style={{ backgroundColor: PRIMARY_ACCENT, color: BACKGROUND_COLOR, boxShadow: `0 5px 20px ${PRIMARY_ACCENT}50` }}
//           >
//             Load More Assets
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { getAllProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";
import { COLORS, SHADOWS } from "../utils/designConstants";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    getAllProducts().then((res) => {
      setProducts(res.data);
    }).catch(err => {
      console.error("Failed to load products:", err);
    });
  }, []);

  // Filter products by type
  const filteredProducts = filter === "all" 
    ? products 
    : products.filter(p => p.type === filter);

  // Categories for filtering
  const categories = [
    { id: "all", label: "All", icon: "🌐" },
    { id: "image", label: "Images", icon: "🖼️" },
    { id: "video", label: "Videos", icon: "🎬" },
    { id: "audio", label: "Audio", icon: "🎵" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Hero Section */}
      <Hero />
      
      {/* Categories Section */}
      <section className="py-8" style={{ backgroundColor: COLORS.cardBg }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2"
                style={{
                  backgroundColor: filter === cat.id ? COLORS.primary : 'transparent',
                  color: filter === cat.id ? COLORS.cardBg : COLORS.textSecondary,
                  border: `2px solid ${filter === cat.id ? COLORS.primary : COLORS.border}`,
                  boxShadow: filter === cat.id ? SHADOWS.md : 'none'
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Marketplace Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* Section Header */}
        <div className="mb-10">
          <h2
            className="text-3xl md:text-4xl font-extrabold mb-3"
            style={{ color: COLORS.textMain }}
          >
            Discover Assets
          </h2>
          <p style={{ color: COLORS.textSecondary }}>
            {filteredProducts.length} {filter === "all" ? "total" : filter} assets available
          </p>
        </div>

        {/* Pinterest-Style Masonry Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div 
            className="text-center py-20 rounded-xl"
            style={{ backgroundColor: COLORS.cardBg }}
          >
            <div 
              className="text-6xl mb-4"
              style={{ color: COLORS.textSecondary }}
            >
              📦
            </div>
            <p 
              className="text-xl font-semibold mb-2"
              style={{ color: COLORS.textMain }}
            >
              {products.length === 0 ? "Loading assets..." : "No assets found"}
            </p>
            <p style={{ color: COLORS.textSecondary }}>
              {products.length === 0 
                ? "Please wait while we fetch the marketplace" 
                : "Try selecting a different category"}
            </p>
          </div>
        )}

        {/* Trending Section */}
        {filteredProducts.length > 6 && (
          <div className="mt-16">
            <h3 
              className="text-2xl font-bold mb-6"
              style={{ color: COLORS.textMain }}
            >
              🔥 Trending This Week
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.slice(0, 3).map((product) => (
                <ProductCard key={`trending-${product._id}`} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div 
          className="mt-16 p-12 rounded-2xl text-center"
          style={{ 
            backgroundColor: `${COLORS.primary}10`,
            border: `2px solid ${COLORS.primary}40`
          }}
        >
          <h3 
            className="text-3xl font-bold mb-4"
            style={{ color: COLORS.textMain }}
          >
            Ready to Share Your Creations?
          </h3>
          <p 
            className="text-lg mb-6"
            style={{ color: COLORS.textSecondary }}
          >
            Join thousands of creators selling their digital assets on our platform
          </p>
          <button 
            className="px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
            style={{ 
              backgroundColor: COLORS.primary, 
              color: COLORS.cardBg,
              boxShadow: SHADOWS.lg
            }}
            onClick={() => window.location.href = '/upload'}
          >
            Start Selling Today
          </button>
        </div>
      </section>
    </div>
  );
}