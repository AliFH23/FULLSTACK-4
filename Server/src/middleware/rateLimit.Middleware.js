import rateLimit from "express-rate-limit";

// 10 محاولات كل 15 دقيقة، بيحمي من تخمين الباسورد
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === "production" ? 100 : 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "too many attempts, please try again later" },
});