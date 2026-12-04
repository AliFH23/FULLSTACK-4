import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import pool from "./src/config/db.js";
import categoryRoutes from "./src/routes/categories.Route.js";
import productRoutes from "./src/routes/products.Route.js";
import userRoutes from "./src/routes/user.Routes.js";
import authRoutes from "./src/routes/auth.Routes.js";
import { errorHandler } from "./src/middleware/errorHandler.Middleware.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api", authRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);
app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

// لازم يكون آخر إشي
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));