import api from "./api";

// Add item
export const addToWishlist = (productId) =>
  api.post(`/wishlist/add/${productId}`);

// Remove item
export const removeFromWishlist = (productId) =>
  api.delete(`/wishlist/remove/${productId}`);

// Get wishlist items
export const getWishlist = () => api.get(`/wishlist`);
