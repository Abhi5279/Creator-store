// import cloudinary from "../config/cloudinary.js";
// import fs from "fs";

// export const uploadFile = async (req, res) => {
//   try {
//     const result = await cloudinary.uploader.upload(req.file.path, {
//       resource_type: "auto",
//       folder: "creator_assets_uploads"
//     });

//     fs.unlinkSync(req.file.path);

//     return res.json({
//       success: true,
//       url: result.secure_url,
//       public_id: result.public_id,
//     });

//   } catch (error) {
//     console.log("CLOUDINARY ERROR =>", error);
//     return res.status(500).json({ success: false, message: "Upload failed" });
//   }
// };



// 1️⃣ File Upload (your existing code)
import cloudinary from "../config/cloudinary.js";
import fs from "fs";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";


// EXISTING WORKING UPLOAD FUNCTION
export const uploadFile = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "auto",
      folder: "creator_assets_uploads"
    });

    fs.unlinkSync(req.file.path);

    return res.json({
      success: true,
      url: result.secure_url,
      public_id: result.public_id,
    });

  } catch (error) {
    console.log("CLOUDINARY ERROR =>", error);
    return res.status(500).json({ success: false, message: "Upload failed" });
  }
};

// 2️⃣ CREATE PRODUCT (new function)
export const createProduct = async (req, res) => {
  try {
    const { title, type, hashtags, description, price, fileUrl } = req.body;

    const product = await Product.create({
      user: req.user._id,
      title,
      type,
      hashtags: hashtags ? hashtags.split(",") : [],
      description,
      price,
      fileUrl, // URL returned from uploadFile()
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Create Product Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 3️⃣ GET ALL PRODUCTS
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("user", "name");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// 4️⃣ GET PRODUCT BY ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "user",
      "name"
    );

    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// 5️⃣ GET MY PRODUCTS (seller)
export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ user: req.user._id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// 6️⃣ GET PRODUCTS WITH SEARCH AND FILTER
export const getProducts = async (req, res) => {
  try {
    const search = req.query.search || "";

    const regex = new RegExp(search, "i");

    const filter =
      search.trim() !== ""
        ? {
          $or: [
            { title: regex },
            { description: regex },
            { type: regex },
            { hashtags: { $in: [regex] } }  // FIXED & SAFE
          ],
        }
        : {};

    const products = await Product.find(filter)
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: products.length,
      products,
    });

  } catch (error) {
    console.log("SEARCH ERROR =>", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};




// 7️⃣ BUY PRODUCT
export const buyProduct = async (req, res) => {
  try {
    const buyerId = req.user._id;
    const { productId } = req.params;

    const product = await Product.findById(productId).populate("user");

    if (!product) return res.status(404).json({ message: "Product not found" });

    const seller = product.user;
    const buyer = await User.findById(buyerId);

    if (seller._id.toString() === buyerId.toString()) {
      return res.status(400).json({ message: "You cannot buy your own product" });
    }

    if (buyer.credits < product.price) {
      return res.status(400).json({ message: "Not enough credits" });
    }

    // Deduct credits from buyer
    buyer.credits -= product.price;

    // Add credits to seller
    seller.credits += product.price;

    // Safe increment (avoids NaN)
    product.salesCount = (product.salesCount || 0) + 1;

    // Mark as sold (only once or for single-license assets)
    if (product.salesCount >= 1) {
      product.isSold = true;
    }

    await product.save();
    await buyer.save();
    await seller.save();

    // Create order record
    const order = await Order.create({
      buyer: buyerId,
      seller: seller._id,
      product: productId,
      amount: product.price,
      purchasedAt: new Date()
    });

    res.json({
      success: true,
      message: "Purchase successful",
      downloadUrl: product.fileUrl,
      order
    });

  } catch (error) {
    console.log("BUY ERROR =>", error);
    res.status(500).json({ message: "Server error" });
  }
};
