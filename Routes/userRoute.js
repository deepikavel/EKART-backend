

import express from "express";
import { register } from "../controllers/userController.js";
import { verify } from "../controllers/userController.js";
import { login } from "../controllers/userController.js";
import { reVerify } from "../controllers/userController.js";
import { forgotPassword } from "../controllers/userController.js";
import { verifyResetOtp } from "../controllers/userController.js";
import { resetPassword } from "../controllers/userController.js";

const router = express.Router();

router.post("/register", register);
router.get("/verify/:token", verify);
router.post("/login", login);
router.post("/reverify", reVerify);
router.post("/forgot-password", forgotPassword);
router.post("/verify-reset-otp", verifyResetOtp);
router.post("/reset-password", resetPassword);

export default router;
