import express from "express";
import { create, getAll } from "./product.controller.js";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import { upload } from "../../middlewares/upload.middleware.js";

const router = express.Router();

// Public
router.get("/", getAll);

// Only admin/vendor can create product (image optional)
router.post(
    "/",
    protect,
    authorize("admin", "vendor"),
    upload.single("image"),
    create
);

export default router;