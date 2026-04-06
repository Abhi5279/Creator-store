import React from "react";
import { useState, useContext } from "react";
import { createProduct } from "../services/productService";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function CreateProduct() {
  const [form, setForm] = useState({
    title: "",
    type: "image",
    hashtags: "",
    description: "",
    price: "",
    fileUrl: ""
  });

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    await createProduct(form, user.token);
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded">
      <h1 className="text-xl font-bold mb-3">Create Product</h1>

      <input name="title" placeholder="Title" onChange={handleChange} className="w-full p-2 border mb-3" />

      <select name="type" onChange={handleChange} className="w-full p-2 border mb-3">
        <option value="image">Image</option>
        <option value="audio">Audio</option>
        <option value="video">Video</option>
      </select>

      <input name="hashtags" placeholder="Comma separated tags" onChange={handleChange} className="w-full p-2 border mb-3" />

      <textarea name="description" placeholder="Description" onChange={handleChange} className="w-full p-2 border mb-3" />

      <input name="price" placeholder="Price" onChange={handleChange} className="w-full p-2 border mb-3" />

      <input name="fileUrl" placeholder="Paste Cloudinary URL" onChange={handleChange} className="w-full p-2 border mb-3" />

      <button onClick={submit} className="w-full bg-black text-white p-2">
        Submit
      </button>
    </div>
  );
}
