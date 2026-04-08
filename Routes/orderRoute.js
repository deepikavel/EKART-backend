import express from "express";
import { createOrder, getOrdersByUser } from "../controllers/orderController.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/create", requireAuth, createOrder);
router.get("/user-orders", requireAuth, getOrdersByUser);

export default router;

