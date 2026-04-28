import express from "express";
import { register } from "./auth.controller.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { registerSchema } from "./auth.validation.js";
import { refresh } from "./auth.controller.js";

const router = express.Router();

router.post("/register", register);
import { login } from "./auth.controller.js";

router.post("/login", login);
router.post("/register", validate(registerSchema), register);

router.post("/refresh", refresh);
export default router;