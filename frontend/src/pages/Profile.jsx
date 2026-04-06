import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getMyProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import { COLORS, SHADOWS, RADIUS } from "../utils/designConstants";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getMyProducts(user.token)
      .then((res) => {
        setProducts(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);
        setLoading(false);
      });
  }, [user.token]);

  // Analytics calculations
  const totalProducts = products.length;
  const totalRevenue = products.reduce((sum, p) => sum + (p.price || 0) * (p.salesCount || 0), 0);
  const avgPrice = totalProducts > 0 ? Math.round(products.reduce((sum, p) => sum + (p.price || 0), 0) / totalProducts) : 0;

  // Stat Card Component
  const StatCard = ({ icon, label, value, color = COLORS.primary }) => (
    <div
      className="p-6 rounded-xl transition-all duration-300 hover:scale-105"
      style={{
        backgroundColor: COLORS.cardBg,
        border: `2px solid ${color}40`,
        boxShadow: SHADOWS.card
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{icon}</span>
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <span style={{ color, fontSize: '20px', fontWeight: 'bold' }}>â€¢</span>
        </div>
      </div>
      <p className="text-sm mb-1" style={{ color: COLORS.textSecondary }}>{label}</p>
      <p className="text-3xl font-extrabold" style={{ color: COLORS.textMain }}>{value}</p>
    </div>
  );

  return (
    <div 
      className="min-h-screen py-10"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="mb-10">
          <h1 
            className="text-4xl font-extrabold mb-2"
            style={{ color: COLORS.textMain }}
          >
            Dashboard
          </h1>
          <p style={{ color: COLORS.textSecondary }}>
            Welcome back, {user?.name || user?.email || "Creator"}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard 
            icon="ðŸ’Ž" 
            label="Total Credits" 
            value={user?.credits || 0}
            color={COLORS.accent}
          />
          <StatCard 
            icon="ðŸ“¦" 
            label="Total Assets" 
            value={totalProducts}
            color={COLORS.primary}
          />
          <StatCard 
            icon="ðŸ’°" 
            label="Total Revenue" 
            value={`${totalRevenue} Credits`}
            color={COLORS.secondary}
          />
          <StatCard 
            icon="ðŸ“Š" 
            label="Avg Price" 
            value={`${avgPrice} Credits`}
            color={COLORS.primary}
          />
        </div>

        {/* Quick Actions */}
        <div 
          className="p-6 rounded-xl mb-10 flex flex-wrap gap-4 items-center justify-between"
          style={{
            backgroundColor: COLORS.cardBg,
            border: `2px solid ${COLORS.border}`,
            boxShadow: SHADOWS.card
          }}
        >
          <div>
            <h2 
              className="text-xl font-bold mb-1"
              style={{ color: COLORS.textMain }}
            >
              Quick Actions
            </h2>
            <p style={{ color: COLORS.textSecondary }}>
              Manage your marketplace presence
            </p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/upload"
              className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.cardBg,
                boxShadow: SHADOWS.md
              }}
            >
              + Upload New Asset
            </Link>
            <Link
              to="/buy-credits"
              className="px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              style={{
                border: `2px solid ${COLORS.secondary}`,
                color: COLORS.secondary,
                backgroundColor: 'transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = COLORS.secondary;
                e.target.style.color = COLORS.cardBg;
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = COLORS.secondary;
              }}
            >
              Buy Credits
            </Link>
          </div>
        </div>

        {/* Products Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 
              className="text-2xl font-extrabold"
              style={{ color: COLORS.textMain }}
            >
              Your Assets
            </h2>
            <span 
              className="px-4 py-2 rounded-full text-sm font-semibold"
              style={{
                backgroundColor: `${COLORS.primary}20`,
                color: COLORS.primary
              }}
            >
              {totalProducts} Total
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-80 rounded-xl animate-pulse"
                  style={{ backgroundColor: COLORS.border }}
                />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div
              className="p-12 rounded-xl text-center"
              style={{
                backgroundColor: COLORS.cardBg,
                border: `2px dashed ${COLORS.border}`
              }}
            >
              <div className="text-6xl mb-4">ðŸ“¦</div>
              <h3 
                className="text-xl font-bold mb-2"
                style={{ color: COLORS.textMain }}
              >
                No Assets Yet
              </h3>
              <p 
                className="mb-6"
                style={{ color: COLORS.textSecondary }}
              >
                Start uploading your digital assets to the marketplace
              </p>
              <Link
                to="/upload"
                className="inline-block px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.cardBg,
                  boxShadow: SHADOWS.md
                }}
              >
                Upload Your First Asset
              </Link>
            </div>
          )}
        </div>

        {/* Performance Insights */}
        {totalProducts > 0 && (
          <div 
            className="mt-10 p-8 rounded-xl"
            style={{
              backgroundColor: `${COLORS.secondary}10`,
              border: `2px solid ${COLORS.secondary}40`
            }}
          >
            <h3 
              className="text-2xl font-bold mb-4"
              style={{ color: COLORS.textMain }}
            >
              Performance Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p 
                  className="text-sm mb-2"
                  style={{ color: COLORS.textSecondary }}
                >
                  Most Expensive Asset
                </p>
                <p 
                  className="text-2xl font-bold"
                  style={{ color: COLORS.accent }}
                >
                  {Math.max(...products.map(p => p.price || 0))} Credits
                </p>
              </div>
              <div>
                <p 
                  className="text-sm mb-2"
                  style={{ color: COLORS.textSecondary }}
                >
                  Cheapest Asset
                </p>
                <p 
                  className="text-2xl font-bold"
                  style={{ color: COLORS.primary }}
                >
                  {Math.min(...products.map(p => p.price || 0))} Credits
                </p>
              </div>
              <div>
                <p 
                  className="text-sm mb-2"
                  style={{ color: COLORS.textSecondary }}
                >
                  Total Value
                </p>
                <p 
                  className="text-2xl font-bold"
                  style={{ color: COLORS.secondary }}
                >
                  {products.reduce((sum, p) => sum + (p.price || 0), 0)} Credits
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
