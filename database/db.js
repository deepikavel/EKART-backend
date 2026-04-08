// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     await mongoose.connect(`${process.env.MONGO_URL}/ekart_db`)
//     console.log("MongoDB connected");
//   } catch (error) {
//     console.error("MongoDB connection failed:", error);
//     process.exit(1);
//   }
// };

// export default connectDB;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoUri = String(process.env.MONGO_URI || "").trim();
    if (!mongoUri) {
      throw new Error("MONGO_URI is missing");
    }
    await mongoose.connect(mongoUri);

    console.log("MongoDB connected ✅");
  } catch (error) {
    console.error("MongoDB connection failed ❌:", error.message);
    throw error;
  }
};

export default connectDB;