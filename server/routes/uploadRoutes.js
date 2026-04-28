import { Router } from "express";
import { uploadImage } from "../controllers/uploadController.js";
import { authenticate, requireRole } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.post("/image", authenticate, requireRole("admin", "editor", "journalist"), upload.single("image"), uploadImage);

export default router;