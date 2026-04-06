import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { COLORS, SHADOWS, RADIUS, TRANSITIONS } from "../utils/designConstants";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/search?query=${query}`);
  };

  return (
    <nav 
      className="w-full px-5 py-4 sticky top-0 z-50"
      style={{ 
        backgroundColor: COLORS.cardBg,
        boxShadow: SHADOWS.card
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold whitespace-nowrap transition-all duration-300 hover:scale-105"
          style={{ color: COLORS.primary }}
        >
          Creator Assets
        </Link>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-2xl">
          <input
            type="text"
            placeholder="Search for avatars, images, sounds, videos..."
            className="w-full px-4 py-2.5 outline-none transition-all"
            style={{
              border: `2px solid ${COLORS.border}`,
              borderRadius: `${RADIUS.md} 0 0 ${RADIUS.md}`,
              color: COLORS.textMain,
            }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            onFocus={(e) => e.target.style.borderColor = COLORS.primary}
            onBlur={(e) => e.target.style.borderColor = COLORS.border}
          />
          <button
            onClick={handleSearch}
            className="px-6 font-medium transition-all hover:opacity-90"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.cardBg,
              borderRadius: `0 ${RADIUS.md} ${RADIUS.md} 0`,
            }}
          >
            Search
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <Link 
            to="/" 
            className="px-3 py-2 rounded-lg transition-all"
            style={{ color: COLORS.textSecondary }}
            onMouseEnter={(e) => {
              e.target.style.color = COLORS.primary;
              e.target.style.backgroundColor = `${COLORS.primary}10`;
            }}
            onMouseLeave={(e) => {
              e.target.style.color = COLORS.textSecondary;
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            Explore
          </Link>

          {user ? (
            <>
              <Link 
                to="/upload" 
                className="px-4 py-2 rounded-lg transition-all font-semibold"
                style={{ 
                  backgroundColor: COLORS.secondary,
                  color: COLORS.cardBg,
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = COLORS.secondaryHover}
                onMouseLeave={(e) => e.target.style.backgroundColor = COLORS.secondary}
              >
                Upload Asset
              </Link>

              <Link 
                to="/profile"
                className="px-3 py-2 rounded-lg transition-all"
                style={{ color: COLORS.textSecondary }}
                onMouseEnter={(e) => {
                  e.target.style.color = COLORS.primary;
                  e.target.style.backgroundColor = `${COLORS.primary}10`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = COLORS.textSecondary;
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                Dashboard
              </Link>

              <Link 
                to="/buy-credits"
                className="px-4 py-2 rounded-full font-semibold transition-all"
                style={{
                  backgroundColor: `${COLORS.accent}15`,
                  color: COLORS.accent,
                  border: `2px solid ${COLORS.accent}`,
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = COLORS.accent;
                  e.target.style.color = COLORS.cardBg;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = `${COLORS.accent}15`;
                  e.target.style.color = COLORS.accent;
                }}
              >
                ðŸ’Ž {user.credits} Credits
              </Link>

              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg transition-all"
                style={{
                  border: `2px solid ${COLORS.border}`,
                  color: COLORS.textSecondary,
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = COLORS.error;
                  e.target.style.borderColor = COLORS.error;
                  e.target.style.color = COLORS.cardBg;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.borderColor = COLORS.border;
                  e.target.style.color = COLORS.textSecondary;
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/auth/login"
                className="px-4 py-2 rounded-lg transition-all"
                style={{
                  border: `2px solid ${COLORS.primary}`,
                  color: COLORS.primary,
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
                Login
              </Link>
              
              <Link 
                to="/auth/register"
                className="px-4 py-2 rounded-lg font-semibold transition-all"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.cardBg,
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = COLORS.primaryHover}
                onMouseLeave={(e) => e.target.style.backgroundColor = COLORS.primary}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg transition-all"
          onClick={() => setOpen(!open)}
          style={{ 
            color: COLORS.primary,
            backgroundColor: `${COLORS.primary}10`
          }}
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden mt-4">
        <div className="flex">
          <input
            type="text"
            placeholder="Search assets..."
            className="w-full px-4 py-2.5 outline-none"
            style={{
              border: `2px solid ${COLORS.border}`,
              borderRadius: `${RADIUS.md} 0 0 ${RADIUS.md}`,
              color: COLORS.textMain,
            }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            onClick={handleSearch}
            className="px-4"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.cardBg,
              borderRadius: `0 ${RADIUS.md} ${RADIUS.md} 0`,
            }}
          >
            ðŸ”
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div 
          className="md:hidden mt-4 pt-4 flex flex-col gap-2"
          style={{
            borderTop: `2px solid ${COLORS.border}`
          }}
        >
          {user ? (
            <>
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg transition-all"
                style={{ color: COLORS.textMain }}
                onMouseEnter={(e) => e.target.style.backgroundColor = COLORS.background}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Explore
              </Link>

              <Link
                to="/upload"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg font-semibold transition-all"
                style={{ 
                  backgroundColor: COLORS.secondary,
                  color: COLORS.cardBg
                }}
              >
                Upload Asset
              </Link>

              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg transition-all"
                style={{ color: COLORS.textMain }}
                onMouseEnter={(e) => e.target.style.backgroundColor = COLORS.background}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Dashboard
              </Link>

              <Link
                to="/buy-credits"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg font-semibold transition-all"
                style={{
                  backgroundColor: `${COLORS.accent}15`,
                  color: COLORS.accent,
                }}
              >
                ðŸ’Ž {user.credits} Credits
              </Link>

              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="px-4 py-3 rounded-lg transition-all text-left"
                style={{
                  border: `2px solid ${COLORS.border}`,
                  color: COLORS.error,
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/auth/login"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg transition-all"
                style={{
                  border: `2px solid ${COLORS.primary}`,
                  color: COLORS.primary,
                  textAlign: 'center'
                }}
              >
                Login
              </Link>

              <Link
                to="/auth/register"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg font-semibold transition-all text-center"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.cardBg,
                }}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
