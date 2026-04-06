// import React from "react";import { useState } from "react";
// import api from "../services/api";
// import ProductCard from "../components/ProductCard";

// export default function Search() {
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const searchProducts = async () => {
//     if (!query.trim()) return;

//     setLoading(true);

//     try {
//       const res = await api.get(`/products?search=${query}`);
//       setResults(res.data);
//     } catch (error) {
//       console.log("Search error:", error);
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="p-6 max-w-xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Search Products</h1>

//       <div className="flex gap-2">
//         <input
//           type="text"
//           placeholder="Search by title, hashtags, type..."
//           className="flex-1 p-2 border rounded"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && searchProducts()}
//         />

//         <button
//           onClick={searchProducts}
//           className="bg-black text-white px-4 rounded"
//         >
//           Search
//         </button>
//       </div>

//       {loading && <p className="mt-4">Searching...</p>}

//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
//         {results.length > 0 ? (
//           results.map((p) => <ProductCard key={p._id} product={p} />)
//         ) : (
//           !loading && <p>No results found.</p>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import api from "../services/api";
// import ProductCard from "../components/ProductCard";

// export default function Search() {
//   const [params] = useSearchParams();
//   const query = params.get("query") || "";

//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const searchProducts = async () => {
//     if (!query) return;

//     setLoading(true);
//     try {
//       const res = await api.get(`/products/search?search=${query}`);
//       setResults(res.data);
//     } catch (error) {
//       console.log("Search error:", error);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     searchProducts();
//   }, [query]);

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-4">Results for: "{query}"</h1>

//       {loading && <p>Searching...</p>}

//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
//         {results.map((p) => (
//           <ProductCard key={p._id} product={p} />
//         ))}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { COLORS, SHADOWS, RADIUS } from "../utils/designConstants";

export default function Search() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get("query") || "";

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState(query);
  const [filter, setFilter] = useState("all");

  const searchProducts = async (searchQuery) => {
    if (!searchQuery) return;

    setLoading(true);
    try {
      const res = await api.get(`/products/search?search=${searchQuery}`);
      setResults(res.data.products || res.data || []);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    searchProducts(query);
  }, [query]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      navigate(`/search?query=${searchInput}`);
    }
  };

  const filteredResults = filter === "all" 
    ? results 
    : results.filter(p => p.type === filter);

  const categories = [
    { id: "all", label: "All", icon: "🌐" },
    { id: "image", label: "Images", icon: "🖼️" },
    { id: "video", label: "Videos", icon: "🎬" },
    { id: "audio", label: "Audio", icon: "🎵" },
  ];

  return (
    <div
      className="min-h-screen py-10"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Search Header */}
        <div className="mb-10">
          <h1 
            className="text-4xl font-extrabold mb-6"
            style={{ color: COLORS.textMain }}
          >
            Search Results
          </h1>

          {/* Search Bar */}
          <div className="flex gap-3 mb-6">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search for assets..."
              className="flex-1 px-6 py-4 rounded-xl outline-none text-lg"
              style={{
                border: `2px solid ${COLORS.border}`,
                backgroundColor: COLORS.cardBg,
                color: COLORS.textMain
              }}
            />
            <button
              onClick={handleSearch}
              className="px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.cardBg,
                boxShadow: SHADOWS.md
              }}
            >
              Search
            </button>
          </div>

          {/* Query Display */}
          {query && (
            <div className="flex items-center gap-2 flex-wrap">
              <span style={{ color: COLORS.textSecondary }}>
                Searching for:
              </span>
              <span 
                className="px-4 py-2 rounded-full font-semibold"
                style={{
                  backgroundColor: `${COLORS.primary}20`,
                  color: COLORS.primary
                }}
              >
                "{query}"
              </span>
              <span style={{ color: COLORS.textSecondary }}>
                • {results.length} results found
              </span>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        <div 
          className="mb-8 p-4 rounded-xl"
          style={{ 
            backgroundColor: COLORS.cardBg,
            border: `2px solid ${COLORS.border}`
          }}
        >
          <div className="flex items-center gap-3 flex-wrap">
            <span 
              className="font-semibold"
              style={{ color: COLORS.textSecondary }}
            >
              Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className="px-4 py-2 rounded-lg font-medium transition-all duration-300"
                style={{
                  backgroundColor: filter === cat.id ? COLORS.primary : 'transparent',
                  color: filter === cat.id ? COLORS.cardBg : COLORS.textSecondary,
                  border: `2px solid ${filter === cat.id ? COLORS.primary : COLORS.border}`,
                }}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="h-80 rounded-xl animate-pulse"
                style={{ backgroundColor: COLORS.border }}
              />
            ))}
          </div>
        ) : filteredResults.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredResults.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Results Summary */}
            <div 
              className="mt-10 p-6 rounded-xl text-center"
              style={{
                backgroundColor: COLORS.cardBg,
                border: `2px solid ${COLORS.border}`
              }}
            >
              <p style={{ color: COLORS.textSecondary }}>
                Showing {filteredResults.length} of {results.length} results
              </p>
            </div>
          </>
        ) : (
          <div
            className="p-16 rounded-xl text-center"
            style={{
              backgroundColor: COLORS.cardBg,
              border: `2px dashed ${COLORS.border}`
            }}
          >
            <div className="text-6xl mb-4">🔍</div>
            <h2 
              className="text-2xl font-bold mb-2"
              style={{ color: COLORS.textMain }}
            >
              No Results Found
            </h2>
            <p 
              className="mb-6"
              style={{ color: COLORS.textSecondary }}
            >
              Try adjusting your search terms or filters
            </p>
            <button
              onClick={() => {
                setFilter("all");
                setSearchInput("");
                navigate("/");
              }}
              className="px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              style={{
                border: `2px solid ${COLORS.primary}`,
                color: COLORS.primary,
                backgroundColor: 'transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = COLORS.primary;
                e.target.style.color = COLORS.cardBg;
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = COLORS.primary;
              }}
            >
              Browse All Assets
            </button>
          </div>
        )}

        {/* Search Tips */}
        <div 
          className="mt-10 p-6 rounded-xl"
          style={{
            backgroundColor: `${COLORS.secondary}10`,
            border: `2px solid ${COLORS.secondary}40`
          }}
        >
          <h3 
            className="text-lg font-bold mb-3"
            style={{ color: COLORS.textMain }}
          >
            💡 Search Tips
          </h3>
          <ul 
            className="space-y-2 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Use specific keywords like "AI avatar" or "logo template"</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Try different variations if you don't find what you need</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Use the filters to narrow down by media type</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
//     </div>
//   );
// }
