

// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true
//     },

//     email: {
//       type: String,
//       required: true,
//       unique: true
//     },

//     password: {
//       type: String,
//       required: true
//     },

//     role: {
//       type: String,
//       enum: ["buyer", "seller"],
//       default: "buyer"
//     },

//     credits: {
//       type: Number,
//       default: 50
//     },

//     // ⭐ WISHLIST FIELD ADDED
//     wishlist: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Product"
//       }
//     ]
//   },
//   { timestamps: true }
// );

// // PASSWORD HASHING — Mongoose 8 syntax
// userSchema.pre(
//   "save",
//   { document: true, query: false },
//   async function () {
//     if (!this.isModified("password")) return;
//     this.password = await bcrypt.hash(this.password, 10);
//   }
// );

// // Compare password for login
// userSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// const User = mongoose.model("User", userSchema);
// export default User;



// // import mongoose from "mongoose";

// // const userSchema = new mongoose.Schema(
// //   {
// //     name: { type: String },

// //     email: {
// //       type: String,
// //       required: true,
// //       unique: true,
// //       lowercase: true
// //     },

// //     provider: {
// //       type: String,
// //       enum: ["otp", "google"],
// //       default: "otp"
// //     },

// //     googleId: {
// //       type: String
// //     },

// //     credits: {
// //       type: Number,
// //       default: 50
// //     },

// //     wishlist: [
// //       {
// //         type: mongoose.Schema.Types.ObjectId,
// //         ref: "Product"
// //       }
// //     ]
// //   },
// //   { timestamps: true }
// // );

// // const User = mongoose.model("User", userSchema);
// // export default User;



import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true // plain password, no hash
    },

    role: {
      type: String,
      enum: ["buyer", "seller"],
      default: "buyer"
    },

    credits: {
      type: Number,
      default: 50
    },

    wishlist: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      }
    ]
  },
  { timestamps: true }
);

// IMPORTANT: REMOVE ALL BCRYPT HOOKS
// No password hashing
// No matchPassword function

const User = mongoose.model("User", userSchema);
export default User;
