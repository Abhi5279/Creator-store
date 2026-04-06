import mongoose from "mongoose";

const creditOrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    razorpayOrderId: String,
    amount: Number,   
    credits: Number,  
    currency: String,

    status: {
      type: String,
      enum: ["created", "paid", "failed"],
      default: "created",
    },

    paymentId: String,
    signature: String,
  },
  { timestamps: true }
);

export default mongoose.model("CreditOrder", creditOrderSchema);
