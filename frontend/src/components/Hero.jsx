import React from "react";
import { Link } from "react-router-dom";
import { COLORS, SHADOWS, RADIUS } from "../utils/designConstants";

export default function Hero() {
  return (
    <section 
      className="py-20 lg:py-28 px-6 relative overflow-hidden"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Subtle Background Gradient */}
      <div 
        className="absolute bottom-0 left-0 w-full h-1/3 opacity-40"
        style={{ 
          background: `linear-gradient(to top, ${COLORS.primary}15, transparent)` 
        }}
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* LEFT: Text Content */}
        <div>
          <h1 
            className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
            style={{ color: COLORS.textMain }}
          >
            Discover and Sell
            <span style={{ color: COLORS.primary }}> AI-Generated Assets</span>
          </h1>

          <p 
            className="text-lg lg:text-xl leading-relaxed mb-8"
            style={{ color: COLORS.textSecondary }}
          > 
            The modern marketplace built for creators. Upload your AI art, templates, visuals, and digital tools. 
            Let the community elevate your work.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/upload"
              className="px-8 py-3.5 text-lg font-bold rounded-xl transition-all duration-300 transform hover:scale-105"
              style={{ 
                backgroundColor: COLORS.primary, 
                color: COLORS.cardBg,
                boxShadow: SHADOWS.lg 
              }}
            >
              Start Selling Today
            </Link>

            <Link
              to="/search"
              className="px-8 py-3.5 text-lg font-bold rounded-xl transition-all duration-300"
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
              Explore Marketplace
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap gap-8">
            <div>
              <p 
                className="text-3xl font-extrabold"
                style={{ color: COLORS.textMain }}
              >
                12,430+
              </p>
              <p style={{ color: COLORS.textSecondary }}>Total Assets</p>
            </div>
            <div>
              <p 
                className="text-3xl font-extrabold"
                style={{ color: COLORS.textMain }}
              >
                8,900+
              </p>
              <p style={{ color: COLORS.textSecondary }}>Active Creators</p>
            </div>
            <div>
              <p 
                className="text-3xl font-extrabold"
                style={{ color: COLORS.accent }}
              >
                $250K+
              </p>
              <p style={{ color: COLORS.textSecondary }}>Creator Earnings</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Visual Mockup */}
        <div className="relative order-first md:order-last">
          <div 
            className="w-full rounded-2xl overflow-hidden flex flex-col p-8"
            style={{ 
              backgroundColor: COLORS.cardBg,
              boxShadow: SHADOWS.xl,
              border: `1px solid ${COLORS.border}`,
              minHeight: '420px'
            }}
          >
            {/* Mock Asset Preview Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="rounded-xl p-4 transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: COLORS.background,
                    border: `2px solid ${COLORS.border}`,
                    boxShadow: SHADOWS.sm
                  }}
                >
                  <div 
                    className="w-full h-24 rounded-lg mb-3"
                    style={{ 
                      backgroundColor: item % 2 === 0 ? `${COLORS.primary}20` : `${COLORS.secondary}20` 
                    }}
                  />
                  <div 
                    className="h-2 rounded-full mb-2"
                    style={{ 
                      backgroundColor: COLORS.border,
                      width: '80%'
                    }}
                  />
                  <div 
                    className="h-2 rounded-full"
                    style={{ 
                      backgroundColor: COLORS.border,
                      width: '60%'
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Featured Badge */}
            <div 
              className="mt-6 px-4 py-2 rounded-full text-center font-bold"
              style={{
                backgroundColor: `${COLORS.accent}20`,
                color: COLORS.accent,
                border: `2px solid ${COLORS.accent}`
              }}
            >
              âœ¨ Featured Marketplace
            </div>
          </div>

          {/* Floating Stat Cards */}
          <div 
            className="absolute -top-4 -right-4 p-4 rounded-xl text-center"
            style={{ 
              backgroundColor: COLORS.cardBg,
              boxShadow: SHADOWS.lg,
              border: `2px solid ${COLORS.primary}`
            }}
          >
            <p className="text-xs font-semibold" style={{ color: COLORS.textSecondary }}>
              New This Week
            </p>
            <p className="text-2xl font-extrabold" style={{ color: COLORS.primary }}>
              420+
            </p>
          </div>

          <div 
            className="absolute -bottom-4 -left-4 p-4 rounded-xl text-center"
            style={{ 
              backgroundColor: COLORS.cardBg,
              boxShadow: SHADOWS.lg,
              border: `2px solid ${COLORS.secondary}`
            }}
          >
            <p className="text-xs font-semibold" style={{ color: COLORS.textSecondary }}>
              Total Sales
            </p>
            <p className="text-2xl font-extrabold" style={{ color: COLORS.secondary }}>
              $45K
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
