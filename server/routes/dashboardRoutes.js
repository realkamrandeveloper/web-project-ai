import { Router } from "express";
import { getDashboardStats } from "../controllers/dashboardController.js";
import { authenticate, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/stats", authenticate, requireRole("admin", "editor"), getDashboardStats);

export default router;