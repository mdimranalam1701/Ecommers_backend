import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import { User } from "./modules/user/user.model.js";
import { protect, authorize } from "./middlewares/auth.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import productRoutes from "./modules/product/product.routes.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan"

const app = express(); // ✅ FIRST create app
//SECURITY MIDDLEWARE
app.use(helmet());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests, try again later"
});
app.use(limiter);

// 🧾 LOGGER
app.use(morgan("dev"));

// body parse
app.use(express.json());

// Routes
app.get("/", (req, res) => {
    res.send("API Running...");
});

// ❌ TEMP TEST ROUTE (we’ll remove later)
app.get("/test-user", async (req, res) => {
    const user = await User.create({
        name: "Imran",
        email: "imran@test.com",
        password: "123456"
    });

    res.json(user);
});

// Auth routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Protected route
app.get("/api/protected", protect, (req, res) => {
    res.json({
        message: "Protected route accessed",
        user: req.user
    });
});

// Admin route
app.get(
  "/api/admin",
  protect,
  authorize("admin"),
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  }
);

// ✅ ALWAYS LAST error handler
app.use(errorHandler);

export default app;