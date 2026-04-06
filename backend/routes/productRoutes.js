// import express from "express";
// import upload from "../utils/uploadHandler.js";
// import {
//     uploadFile,
//     createProduct,
//     getAllProducts,
//     getProductById,
//     getMyProducts,
//     getProducts,
//     buyProduct,
// } from "../controllers/productController.js";
// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// // Upload only
// router.post("/upload", upload.single("file"), uploadFile);

// // Create product (after file upload)
// router.post("/", protect, createProduct);

// // Get all
// router.get("/", getAllProducts);

// // Get one
// router.get("/:id", getProductById);

// // Get my products
// router.get("/my/products", protect, getMyProducts);

// // Search and filter
// router.get("/search", getProducts);

// // Buy product
// router.post("/buy/:productId", protect, buyProduct);


// export default router;


import express from "express";
import upload from "../utils/uploadHandler.js";
import {
    uploadFile,
    createProduct,
    getAllProducts,
    getProductById,
    getMyProducts,
    getProducts,
    buyProduct,
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Upload only
router.post("/upload", upload.single("file"), uploadFile);

// Create product
router.post("/", protect, createProduct);

// Search (MOVE THIS ABOVE /:id)
router.get("/search", getProducts);

// Get all
router.get("/", getAllProducts);

// Get my products
router.get("/my/products", protect, getMyProducts);

// Get one (must be LAST)
router.get("/:id", getProductById);

// Buy product
router.post("/buy/:productId", protect, buyProduct);

export default router;

