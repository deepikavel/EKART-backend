import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export async function requireAuth(req, res, next) {
  try {
    const header = String(req.headers.authorization || "");
    const token = header.startsWith("Bearer ") ? header.slice("Bearer ".length).trim() : "";

    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    if (!process.env.SECRET_KEY) {
      return res.status(500).json({ success: false, message: "SECRET_KEY is not defined" });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const userId = decoded?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const user = await User.findById(userId).select("email firstName lastName role");
    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
}

