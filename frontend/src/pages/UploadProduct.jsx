import React, { useState } from "react";
import { uploadFile, createProduct } from "../services/productService";
import { useNavigate } from "react-router-dom";
import { COLORS, SHADOWS, RADIUS } from "../utils/designConstants";

export default function UploadProduct() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("image");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleFileChange = (selectedFile) => {
    setMessage(null);
    setFile(selectedFile);
    if (preview) URL.revokeObjectURL(preview);
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
      if (selectedFile.type.startsWith('video')) setType('video');
      else if (selectedFile.type.startsWith('audio')) setType('audio');
      else setType('image');
    } else {
      setPreview('');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handlePublish = async () => {
    if (!file) {
      setMessage({ type: 'error', text: "Please select a file to upload first." });
      return;
    }
    if (!title || !description || !price) {
      setMessage({ type: 'error', text: "Title, description, and price are required." });
      return;
    }

    setLoading(true);
    setMessage({ type: 'info', text: "Uploading file..." });

    try {
      const formData = new FormData();
      formData.append("file", file);
      const uploadRes = await uploadFile(formData);
      const fileUrl = uploadRes.data.url;
      
      setMessage({ type: 'info', text: "Creating product..." });

      const data = {
        title,
        description,
        type,
        hashtags,
        price: Number(price),
        fileUrl,
      };

      const createRes = await createProduct(data, token);
      setMessage({ type: 'success', text: "Success! Product published." });

      setTimeout(() => navigate(`/product/${createRes.data._id}`), 1500);
    } catch (err) {
      console.error("PUBLISH ERROR =>", err);
      setMessage({ 
        type: 'error', 
        text: err.response?.data?.message || "Failed to publish product." 
      });
    }
    setLoading(false);
  };

  const MessageComponent = ({ type, text }) => {
    let bgColor = COLORS.background;
    let textColor = COLORS.textMain;
    
    if (type === 'error') {
      bgColor = '#FEE2E2';
      textColor = COLORS.error;
    } else if (type === 'success') {
      bgColor = '#D1FAE5';
      textColor = COLORS.success;
    } else {
      bgColor = '#DBEAFE';
      textColor = COLORS.primary;
    }

    return (
      <div 
        className="p-4 mb-6 rounded-xl font-medium text-center"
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

  return (
    <div
      className="min-h-screen py-10"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-10">
          <h1 
            className="text-4xl font-extrabold mb-2"
            style={{ color: COLORS.textMain }}
          >
            Upload New Asset
          </h1>
          <p style={{ color: COLORS.textSecondary }}>
            Share your digital creation with the marketplace
          </p>
        </div>

        {message && <MessageComponent {...message} />}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT: File Upload */}
          <div>
            <h2 
              className="text-xl font-bold mb-4"
              style={{ color: COLORS.textMain }}
            >
              1. Upload Media
            </h2>

            {/* Type Selector */}
            <div 
              className="p-4 rounded-xl mb-6"
              style={{ 
                backgroundColor: COLORS.cardBg,
                border: `2px solid ${COLORS.border}`
              }}
            >
              <label 
                className="block mb-2 font-semibold"
                style={{ color: COLORS.textMain }}
              >
                Asset Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full p-3 rounded-xl outline-none"
                style={{ 
                  border: `2px solid ${COLORS.border}`,
                  backgroundColor: COLORS.cardBg,
                  color: COLORS.textMain
                }}
                disabled={loading}
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
                <option value="audio">Audio</option>
              </select>
            </div>

            {/* Drag & Drop Area */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="relative rounded-xl border-2 border-dashed transition-all duration-300"
              style={{ 
                borderColor: file ? COLORS.success : COLORS.border,
                backgroundColor: COLORS.cardBg,
                minHeight: '300px'
              }}
            >
              {!preview ? (
                <label className="flex flex-col items-center justify-center h-full min-h-[300px] cursor-pointer">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${COLORS.primary}20` }}
                  >
                    <span className="text-4xl">ðŸ“</span>
                  </div>
                  <p 
                    className="text-lg font-semibold mb-2"
                    style={{ color: COLORS.textMain }}
                  >
                    Drop your file here
                  </p>
                  <p style={{ color: COLORS.textSecondary }}>
                    or click to browse
                  </p>
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={loading}
                  />
                </label>
              ) : (
                <div className="p-4">
                  {type === "image" && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-auto max-h-[400px] object-contain rounded-lg"
                    />
                  )}
                  {type === "video" && (
                    <video
                      src={preview}
                      className="w-full max-h-[400px] rounded-lg"
                      controls
                    />
                  )}
                  {type === "audio" && (
                    <div 
                      className="p-8 rounded-lg text-center"
                      style={{ backgroundColor: COLORS.background }}
                    >
                      <div className="text-6xl mb-4">ðŸŽµ</div>
                      <audio src={preview} controls className="w-full" />
                    </div>
                  )}
                  <button
                    onClick={() => {
                      setFile(null);
                      setPreview('');
                    }}
                    className="mt-4 px-4 py-2 rounded-lg font-medium transition-all"
                    style={{
                      backgroundColor: `${COLORS.error}20`,
                      color: COLORS.error
                    }}
                  >
                    Remove File
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Product Details */}
          <div>
            <h2 
              className="text-xl font-bold mb-4"
              style={{ color: COLORS.textMain }}
            >
              2. Product Details
            </h2>

            <div className="space-y-4">
              {/* Title */}
              <div>
                <label 
                  className="block mb-2 font-semibold"
                  style={{ color: COLORS.textMain }}
                >
                  Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-3 rounded-xl outline-none"
                  style={{ 
                    border: `2px solid ${COLORS.border}`,
                    backgroundColor: COLORS.cardBg,
                    color: COLORS.textMain
                  }}
                  placeholder="Enter a catchy title"
                  disabled={loading}
                />
              </div>

              {/* Description */}
              <div>
                <label 
                  className="block mb-2 font-semibold"
                  style={{ color: COLORS.textMain }}
                >
                  Description *
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 rounded-xl outline-none h-32 resize-none"
                  style={{ 
                    border: `2px solid ${COLORS.border}`,
                    backgroundColor: COLORS.cardBg,
                    color: COLORS.textMain
                  }}
                  placeholder="Describe your asset"
                  disabled={loading}
                />
              </div>

              {/* Hashtags */}
              <div>
                <label 
                  className="block mb-2 font-semibold"
                  style={{ color: COLORS.textMain }}
                >
                  Tags
                </label>
                <input
                  type="text"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  className="w-full p-3 rounded-xl outline-none"
                  style={{ 
                    border: `2px solid ${COLORS.border}`,
                    backgroundColor: COLORS.cardBg,
                    color: COLORS.textMain
                  }}
                  placeholder="art, digital, ai, template"
                  disabled={loading}
                />
              </div>

              {/* Price */}
              <div>
                <label 
                  className="block mb-2 font-semibold"
                  style={{ color: COLORS.textMain }}
                >
                  Price (Credits) *
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full p-3 rounded-xl outline-none"
                  style={{ 
                    border: `2px solid ${COLORS.border}`,
                    backgroundColor: COLORS.cardBg,
                    color: COLORS.textMain
                  }}
                  placeholder="100"
                  min="1"
                  disabled={loading}
                />
              </div>

              {/* Publish Button */}
              <button
                onClick={handlePublish}
                disabled={loading}
                className="w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 mt-6"
                style={{
                  backgroundColor: loading ? COLORS.textSecondary : COLORS.primary,
                  color: COLORS.cardBg,
                  boxShadow: SHADOWS.lg,
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? "Publishing..." : "Publish Asset"}
              </button>
            </div>
          </div>
        </div>

        {/* Tips Section */}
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
            ðŸ’¡ Tips for Success
          </h3>
          <ul 
            className="space-y-2 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            <li className="flex items-start">
              <span className="mr-2">â€¢</span>
              <span>Use high-quality files for better sales</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">â€¢</span>
              <span>Write clear, detailed descriptions</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">â€¢</span>
              <span>Add relevant tags to help buyers find your asset</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">â€¢</span>
              <span>Price competitively based on similar assets</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
