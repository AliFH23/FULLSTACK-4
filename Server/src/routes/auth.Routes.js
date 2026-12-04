import express from "express";
import {
  registerController,
  loginController,
  refreshController,
  logoutController,
  meController,
} from "../controller/auth.Controller.js";
import { validate } from "../middleware/validate.Middleware.js";
import { protect } from "../middleware/auth.Middleware.js";
import { authLimiter } from "../middleware/rateLimit.Middleware.js";
import { registerSchema, loginSchema } from "../validation/auth.Validation.js";

const router = express.Router();

router.post("/auth/register", authLimiter, validate(registerSchema), registerController);
router.post("/auth/login", authLimiter, validate(loginSchema), loginController);
router.post("/auth/refresh", refreshController);
router.post("/auth/logout", logoutController);
router.get("/auth/me", protect, meController);

export default router;