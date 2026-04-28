import { Router } from "express";
import { getCurrentAdmin, loginAdmin } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { loginSchema } from "../validators/authValidators.js";

const router = Router();

router.post("/login", validate(loginSchema), loginAdmin);
router.get("/me", protect, getCurrentAdmin);

export default router;

