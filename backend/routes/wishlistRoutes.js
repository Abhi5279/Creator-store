import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} from "../controllers/wishlistController.js";

const router = express.Router();

// Add
router.post("/add/:productId", protect, addToWishlist);

// Remove
router.delete("/remove/:productId", protect, removeFromWishlist);

// Get all
router.get("/", protect, getWishlist);

export default router;
