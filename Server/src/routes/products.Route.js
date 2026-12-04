import express from "express";
import {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  getProductsByCategoryNameController,
  updateProductController,
  deleteProductController,
} from "../controller/products.Controller.js";
import { validate } from "../middleware/validate.Middleware.js";
import { createProductSchema, updateProductSchema } from "../validation/products.Validation.js";
import { protect, authorize } from "../middleware/auth.Middleware.js";

const router = express.Router();

// عامة
router.get("/products", getAllProductsController);
router.get("/products/category/:name", getProductsByCategoryNameController);
router.get("/products/:id", getProductByIdController);

// محمية: التاجر أو الأدمن
router.post("/products", protect, authorize("trader", "admin"), validate(createProductSchema), createProductController);
router.put("/products/:id", protect, authorize("trader", "admin"), validate(updateProductSchema), updateProductController);
router.delete("/products/:id", protect, authorize("trader", "admin"), deleteProductController);

export default router;