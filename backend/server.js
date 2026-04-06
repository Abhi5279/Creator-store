// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// dotenv.config();
// import connectDB from "./config/db.js";
// import productRoutes from "./routes/productRoutes.js";
// import authRoutes from "./routes/authRoutes.js";
// import paymentRoutes from "./routes/paymentRoutes.js";
// import creditRoutes from "./routes/creditRoutes.js";
// import aiRoutes from "./routes/aiRoutes.js";


// const app = express();

// // Middlewares
// app.use(cors());
// // app.use(express.json({ limit: "20mb" }));
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());


// // DB connection
// connectDB();

// // Test route
// app.get("/", (req, res) => {
//   res.send("Creator Assets Backend Running");
// });

// // Server start
// const PORT = process.env.PORT || 5000;



// app.use("/api/auth", authRoutes);


// app.use("/api/products", productRoutes);


// app.use("/api/payments", paymentRoutes);


// app.use("/api/credits", creditRoutes);


// app.use("/api/ai", aiRoutes);




// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
//   console.log("RZP_KEY_ID:", process.env.RZP_KEY_ID);
//   console.log("RZP_KEY_SECRET:", process.env.RZP_KEY_SECRET ? "Loaded" : "Missing");
// });


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";

// ROUTES
import authRoutes from "./routes/authRoutes.js";
// import googleAuthRoute from "./routes/auth.google-token.js";
import productRoutes from "./routes/productRoutes.js";
import creditRoutes from "./routes/creditRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB
connectDB();

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Creator Assets Backend Running");
});

app.use((req, res, next) => {
  if (req.method === "GET") {
    req.headers["content-type"] = "text/plain";
  }
  next();
});

// API ROUTES


app.use("/api/auth", authRoutes);
// app.use("/api/auth", googleAuthRoute);

app.use("/api/products", productRoutes);
app.use("/api/credits", creditRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/analytics", analyticsRoutes);


// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log("RZP_KEY_ID:", process.env.RZP_KEY_ID);
  console.log("RZP_KEY_SECRET:", process.env.RZP_KEY_SECRET ? "Loaded" : "Missing");
});
