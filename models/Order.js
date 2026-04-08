import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
    image: { type: String, default: "" },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true, index: true },
    userName: { type: String, default: "" },
    payeeUpi: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    paymentStatus: { type: String, enum: ["paid", "cod"], default: "paid" },
    transactionId: { type: String, required: true, unique: true },
    items: { type: [orderItemSchema], default: [] },
    shippingAddress: {
      fullName: { type: String, default: "" },
      phoneNo: { type: String, default: "" },
      addressLine: { type: String, default: "" },
      city: { type: String, default: "" },
      zipcode: { type: String, default: "" },
    },
    purchasedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);

