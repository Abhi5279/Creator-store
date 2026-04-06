import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getSellerAnalytics } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/seller", protect, getSellerAnalytics);

export default router;

