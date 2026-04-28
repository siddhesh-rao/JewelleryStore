import { Router } from "express";
import {
  getDashboardOverview,
  getMonthlyAnalytics,
  getYearlyAnalytics,
} from "../controllers/analyticsController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect, authorize("super-admin", "manager"));
router.get("/dashboard", getDashboardOverview);
router.get("/monthly", getMonthlyAnalytics);
router.get("/yearly", getYearlyAnalytics);

export default router;

