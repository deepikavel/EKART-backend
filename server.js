import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./database/db.js";
import userRouter from "./Routes/userRoute.js";
import orderRouter from "./Routes/orderRoute.js";

const app = express();
const PORT = process.env.PORT || 8000;
const FRONTEND_URL = String(process.env.FRONTEND_URL || "*").trim();

// Middleware
app.use(
  cors({
    origin: FRONTEND_URL === "*" ? true : FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => { 
  res.json({ message: "Welcome to the API" });
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/order", orderRouter);

// Global Error Handler (Prevents the 500 error from crashing silently)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err?.message || "Internal Server Error" });
});

// Start connection then server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};
startServer();

export default app;