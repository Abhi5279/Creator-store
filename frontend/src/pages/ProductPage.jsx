

import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getProductById, buyProduct } from "../services/productService";
import { AuthContext } from "../context/AuthContext";
import { COLORS, SHADOWS, RADIUS } from "../utils/designConstants";

// Message Component for alerts
const MessageComponent = ({ text }) => {
  if (!text) return null;
  let bgColor = COLORS.background;
  let textColor = COLORS.textMain;
  
  if (text.startsWith('Error')) {
    bgColor = '#FEE2E2';
    textColor = COLORS.error;
  } else if (text.startsWith('Success')) {
    bgColor = '#D1FAE5';
    textColor = COLORS.success;
  } else {
    bgColor = '#DBEAFE';
    textColor = COLORS.primary;
  }

  return (
    <div 
      className="p-4 mb-6 rounded-xl text-center font-medium"
      style={{ 
        backgroundColor: bgColor, 
        color: textColor,
        border: `2px solid ${textColor}40`
      }}
    >
      {text}
    </div>
  );
};

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [loadingBuy, setLoadingBuy] = useState(false);
  const [message, setMessage] = useState(null);

  const { user, setUser } = useContext(AuthContext);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getProductById(id);
        if (!mounted) return;
        setProduct(res.data);
        if (res.data.purchased) setHasPurchased(true);
      } catch (err) {
        console.error("Failed to load product:", err);
        setMessage("Error loading product details.");
      }
    };
    load();
    return () => { mounted = false; };
  }, [id]);

  const userId = user?.id || user?._id;
  const isOwner = user && userId === (product?.user?._id || product?.user?.id || product?.user);

  const handleBuy = async () => {
    if (!user) {
      setMessage("Error: Please login to buy this asset.");
      return;
    }

    if (user.credits < product.price) {
      setMessage("Error: You do not have enough credits. Please top-up.");
      return;
    }

    try {
      setLoadingBuy(true);
      const res = await buyProduct(id, token);
      setLoadingBuy(false);

      setMessage("Success! Purchase successful. Download starting shortly.");
      setHasPurchased(true);

      const amount = res.data?.order?.amount ?? product.price;

      if (setUser) {
        setUser((prev) => {
          if (!prev) return prev;
          const updated = { ...prev, credits: (prev.credits || 0) - amount };
          localStorage.setItem("user", JSON.stringify(updated));
          localStorage.setItem("credits", String(updated.credits));
          return updated;
        });
      }

      const downloadUrl = res.data?.downloadUrl || product.fileUrl;
      if (downloadUrl) {
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = product.title || "file";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    } catch (err) {
      setLoadingBuy(false);
      console.error("Buy failed:", err);
      setMessage(`Error: Purchase failed: ${err.response?.data?.message || "Server Error"}`);
    }
  };

  const handleForceDownload = async () => {
    try {
      setMessage("Success! Download preparing...");
      const url = product.fileUrl;
      if (!url) throw new Error("File URL missing.");

      const link = document.createElement("a");
      link.href = url;
      link.download = product.title || "file";
      document.body.appendChild(link);
      link.click();
      link.remove();

      setMessage("Success! Download started!");
    } catch (err) {
      console.error("Download error:", err);
      setMessage("Error: Failed to download file.");
    }
  };

  // Media Preview Component
  const MediaPreview = ({ product }) => {
    const url = product.fileUrl;
    const type = product.type || "image";
    const mediaClass = "w-full h-auto max-h-[600px] object-contain rounded-xl";

    if (!url) {
      return (
        <div 
          className="w-full h-[450px] flex items-center justify-center rounded-xl"
          style={{ backgroundColor: COLORS.background }}
        >
          <p style={{ color: COLORS.textSecondary }}>Media preview unavailable</p>
        </div>
      );
    }

    if (type === "image") {
      return <img src={url} alt={product.title} className={mediaClass} />;
    }

    if (type === "video") {
      return (
        <video
          src={url}
          className={mediaClass}
          controls
          poster={product.thumbnail || ""}
        />
      );
    }

    if (type === "audio") {
      return (
        <div 
          className="w-full p-8 rounded-xl flex flex-col justify-center"
          style={{ backgroundColor: COLORS.background, boxShadow: SHADOWS.lg }}
        >
          <p 
            className="font-bold text-2xl mb-4 text-center"
            style={{ color: COLORS.primary }}
          >
            🎵 {product.title}
          </p>
          <audio src={url} controls className="w-full" />
        </div>
      );
    }

    return (
      <div 
        className="w-full p-6 rounded-xl text-center"
        style={{ backgroundColor: COLORS.background, color: COLORS.textSecondary }}
      >
        File Preview: {type.toUpperCase()} - No visual preview available.
      </div>
    );
  };

  // Download Card Component
  const DownloadCard = () => (
    <div
      className="w-full h-[450px] flex flex-col items-center justify-center rounded-2xl p-8"
      style={{ 
        backgroundColor: COLORS.cardBg,
        border: `3px solid ${COLORS.success}`,
        boxShadow: SHADOWS.xl
      }}
    >
      <span className="text-6xl mb-4">✅</span>
      <h2 
        className="text-2xl font-extrabold mb-6"
        style={{ color: COLORS.textMain }}
      >
        Download Access Granted
      </h2>
      <button
        onClick={handleForceDownload}
        className="w-full max-w-sm py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
        style={{ 
          backgroundColor: COLORS.success, 
          color: COLORS.cardBg,
          boxShadow: SHADOWS.lg
        }}
      >
        Download {product.title || 'Asset'}
      </button>
    </div>
  );

  // Loading State
  if (!product) {
    return (
      <div
        className="min-h-screen p-8 lg:p-12"
        style={{ backgroundColor: COLORS.background }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 animate-pulse">
          <div 
            className="lg:col-span-7 h-[600px] rounded-xl"
            style={{ backgroundColor: COLORS.border }}
          />
          <div className="lg:col-span-5 space-y-6">
            <div 
              className="h-10 w-3/4 rounded-full"
              style={{ backgroundColor: COLORS.border }}
            />
            <div 
              className="h-4 w-1/3 rounded-full"
              style={{ backgroundColor: COLORS.border }}
            />
            <div 
              className="h-8 w-1/4 rounded-full"
              style={{ backgroundColor: `${COLORS.primary}30` }}
            />
            <div 
              className="h-16 rounded-lg"
              style={{ backgroundColor: COLORS.border }}
            />
            <div 
              className="h-40 rounded-lg"
              style={{ backgroundColor: COLORS.border }}
            />
            <div 
              className="h-12 rounded-full"
              style={{ backgroundColor: COLORS.primary }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Main Render
  return (
    <div 
      className="min-h-screen py-10"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <MessageComponent text={message} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* LEFT: Product Media & Description */}
          <div className="lg:col-span-7 space-y-6">
            {/* Media/Download Block */}
            <div
              className="w-full rounded-2xl overflow-hidden border p-6"
              style={{ 
                borderColor: COLORS.border,
                backgroundColor: COLORS.cardBg,
                boxShadow: SHADOWS.lg
              }}
            >
              {(isOwner || hasPurchased) ? <DownloadCard /> : <MediaPreview product={product} />}
            </div>

            {/* Description */}
            <div 
              className="p-6 rounded-xl border"
              style={{ 
                backgroundColor: COLORS.cardBg,
                borderColor: COLORS.border,
                boxShadow: SHADOWS.card
              }}
            >
              <h2 
                className="text-2xl font-bold mb-4"
                style={{ color: COLORS.textMain }}
              >
                Product Description
              </h2>
              <p 
                className="leading-relaxed"
                style={{ color: COLORS.textSecondary }}
              >
                {product.description || "A detailed description of this premium digital asset."}
              </p>

              {/* Licensing Info */}
              <div 
                className="mt-6 border-t pt-4"
                style={{ borderColor: COLORS.border }}
              >
                <h3 
                  className="text-lg font-bold mb-3"
                  style={{ color: COLORS.textMain }}
                >
                  Licensing & Trust
                </h3>
                <ul 
                  className="space-y-2 text-sm"
                  style={{ color: COLORS.textSecondary }}
                >
                  <li className="flex items-center">
                    <span 
                      className="mr-2 text-xl"
                      style={{ color: COLORS.success }}
                    >
                      ✓
                    </span> 
                    Royalty-Free & Commercial Use Rights
                  </li>
                  <li className="flex items-center">
                    <span 
                      className="mr-2 text-xl"
                      style={{ color: COLORS.primary }}
                    >
                      ✦
                    </span> 
                    Secure & Trustable Source
                  </li>
                  <li className="flex items-center">
                    <span 
                      className="mr-2 text-xl"
                      style={{ color: COLORS.primary }}
                    >
                      ✦
                    </span> 
                    File Type: {product.type || 'Asset'}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT: Details & Purchase */}
          <div className="lg:col-span-5 space-y-6">
            {/* Title */}
            <h1 
              className="text-4xl font-extrabold"
              style={{ color: COLORS.textMain }}
            >
              {product.title}
            </h1>
            
            {/* Creator Info */}
            <div 
              className="space-y-1 border-b pb-4"
              style={{ borderColor: COLORS.border }}
            >
              <p 
                className="text-sm"
                style={{ color: COLORS.textSecondary }}
              >
                Created by:{" "}
                <span 
                  className="font-semibold"
                  style={{ color: COLORS.textMain }}
                >
                  {product.user?.name || product.user?.id || "Unknown Creator"}
                </span>
              </p>
            </div>

            {/* Pricing & Action Box */}
            <div 
              className="p-6 rounded-xl border-2"
              style={{ 
                backgroundColor: COLORS.cardBg,
                borderColor: `${COLORS.primary}50`,
                boxShadow: SHADOWS.xl
              }}
            >
              <p 
                className="text-lg font-semibold mb-2"
                style={{ color: COLORS.textSecondary }}
              >
                Price:
              </p>
              <p 
                className="text-5xl font-extrabold mb-6"
                style={{ color: COLORS.textMain }}
              >
                {product.price}
                <span 
                  className="text-xl ml-2"
                  style={{ color: COLORS.primary }}
                >
                  Credits
                </span>
              </p>

              {/* Action Buttons */}
              {user ? (
                isOwner ? (
                  <p 
                    className="font-bold text-center py-3 rounded-lg"
                    style={{ 
                      color: COLORS.textMain,
                      backgroundColor: `${COLORS.primary}20`
                    }}
                  >
                    You own this product
                  </p>
                ) : hasPurchased ? (
                  <button
                    onClick={handleForceDownload}
                    className="w-full py-3 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105"
                    style={{ 
                      backgroundColor: COLORS.success,
                      color: COLORS.cardBg,
                      boxShadow: SHADOWS.lg
                    }}
                  >
                    Download File Again
                  </button>
                ) : (
                  <button
                    onClick={handleBuy}
                    disabled={loadingBuy}
                    className="w-full py-3 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: loadingBuy ? COLORS.textSecondary : COLORS.primary,
                      color: COLORS.cardBg,
                      boxShadow: SHADOWS.lg,
                      opacity: loadingBuy ? 0.7 : 1
                    }}
                  >
                    {loadingBuy ? "Processing..." : `Buy Now (${product.price} Credits)`}
                  </button>
                )
              ) : (
                <button
                  disabled
                  className="w-full py-3 text-lg font-bold rounded-xl"
                  style={{
                    backgroundColor: COLORS.border,
                    color: COLORS.textSecondary
                  }}
                >
                  Login to Purchase
                </button>
              )}
            </div>

            {/* Features Box */}
            <div 
              className="p-6 rounded-xl border"
              style={{ 
                backgroundColor: COLORS.cardBg,
                borderColor: COLORS.border
              }}
            >
              <h3 
                className="text-lg font-bold mb-3"
                style={{ color: COLORS.textMain }}
              >
                Compatibility & Features
              </h3>
              <ul 
                className="space-y-2 text-sm"
                style={{ color: COLORS.textSecondary }}
              >
                <li className="flex items-center">
                  <span 
                    className="mr-2 text-xl"
                    style={{ color: COLORS.primary }}
                  >
                    ✓
                  </span> 
                  High-Resolution Source File
                </li>
                <li className="flex items-center">
                  <span 
                    className="mr-2 text-xl"
                    style={{ color: COLORS.primary }}
                  >
                    ✓
                  </span> 
                  Immediate Digital Download
                </li>
                <li className="flex items-center">
                  <span 
                    className="mr-2 text-xl"
                    style={{ color: COLORS.primary }}
                  >
                    ✓
                  </span> 
                  Compatible with All Major Software
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}