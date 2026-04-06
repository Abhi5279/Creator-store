import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { addCredits } from "../controllers/creditController.js";

const router = express.Router();

router.post("/add", protect, addCredits);

export default router;
