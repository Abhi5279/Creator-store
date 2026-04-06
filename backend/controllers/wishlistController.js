import User from "../models/User.js";
import Product from "../models/Product.js";

// ADD TO WISHLIST
export const addToWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;

    const user = await User.findById(userId);

    // If already exists
    if (user.wishlist.includes(productId)) {
      return res.json({ success: true, message: "Already in wishlist" });
    }

    user.wishlist.push(productId);
    await user.save();

    res.json({ success: true, message: "Added to wishlist" });

  } catch (error) {
    console.log("WISHLIST ADD ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// REMOVE FROM WISHLIST
export const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;

    await User.findByIdAndUpdate(userId, {
      $pull: { wishlist: productId }
    });

    res.json({ success: true, message: "Removed from wishlist" });

  } catch (error) {
    console.log("WISHLIST REMOVE ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// GET ALL WISHLIST ITEMS
export const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate("wishlist");

    res.json({
      success: true,
      count: user.wishlist.length,
      wishlist: user.wishlist,
    });

  } catch (error) {
    console.log("WISHLIST GET ERROR:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
