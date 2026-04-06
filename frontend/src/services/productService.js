import api from "./api";

export const uploadFile = (formData) =>
  api.post("/products/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const createProduct = (data, token) =>
  api.post("/products", data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getAllProducts = () => api.get("/products");

export const getMyProducts = (token) =>
  api.get("/products/my/products", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getProductById = (id) => api.get(`/products/${id}`);


// ✅ ADD THIS BUY PRODUCT EXPORT
export const buyProduct = (id, token) =>
  api.post(`/products/buy/${id}`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
