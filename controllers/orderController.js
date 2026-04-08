import { Order } from "../models/Order.js";

const PAYEE_UPI = "deepi022005@okicici";

export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    const userEmail = String(req.user?.email || "").trim();
    const userName = `${req.user?.firstName || ""} ${req.user?.lastName || ""}`.trim();

    if (!userEmail) {
      return res.status(400).json({
        success: false,
        message: "User email is required",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one product is required",
      });
    }

    const normalizedItems = items.map((item) => ({
      productId: String(item.id ?? item.productId ?? ""),
      title: String(item.title ?? ""),
      price: Number(item.price ?? 0),
      qty: Number(item.qty ?? 1),
      image: String(item.image ?? ""),
    }));

    const invalidItem = normalizedItems.find(
      (item) => !item.productId || !item.title || item.price <= 0 || item.qty <= 0
    );
    if (invalidItem) {
      return res.status(400).json({
        success: false,
        message: "Invalid product data in cart",
      });
    }

    const amount = normalizedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const transactionId = `TXN-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    const method = String(paymentMethod || "upi").toLowerCase();
    const paymentStatus = method === "cod" ? "cod" : "paid";

    const order = await Order.create({
      userEmail,
      userName: userName || "",
      payeeUpi: PAYEE_UPI,
      amount,
      currency: "INR",
      paymentStatus,
      transactionId,
      items: normalizedItems,
      shippingAddress: {
        fullName: String(shippingAddress?.fullName || ""),
        phoneNo: String(shippingAddress?.phoneNo || ""),
        addressLine: String(shippingAddress?.addressLine || ""),
        city: String(shippingAddress?.city || ""),
        zipcode: String(shippingAddress?.zipcode || ""),
      },
    });

    return res.status(201).json({
      success: true,
      message: paymentStatus === "cod" ? "Order placed with Cash on Delivery ✅" : "Payment successful and purchase saved ✅",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getOrdersByUser = async (req, res) => {
  try {
    const userEmail = String(req.user?.email || "").trim();
    const orders = await Order.find({ userEmail }).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

