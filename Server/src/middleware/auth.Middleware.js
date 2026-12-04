import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";

// protect: بيتأكد إنه في access token صالح بالـ header
export const protect = (req, res, next) => {
  const header = req.headers.authorization;

  // الشكل المتوقع: Bearer <token>
  if (!header || !header.startsWith("Bearer ")) {
    return next(new AppError("not authorized, no token", 401));
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (error) {
    next(error);
  }
};

// authorize: بيسمح لأدوار معينة بس
// الاستخدام: authorize("admin")
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError("you are not allowed to do this", 403));
    }
    next();
  };
};