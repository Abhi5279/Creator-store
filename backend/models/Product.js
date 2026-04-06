import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // seller ID
    },
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String, // image / audio / video
      enum: ["image", "audio", "video"],
      required: true,
    },
    hashtags: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      default: "",
    },

    fileUrl: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },
    salesCount: { type: Number, default: 0 },
    isSold: { type: Boolean, default: false },

  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
