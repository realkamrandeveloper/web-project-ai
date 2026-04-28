import { Router } from "express";
import { createCategory, deleteCategory, listCategories, updateCategory } from "../controllers/categoryController.js";
import { authenticate, requireRole } from "../middleware/auth.js";
import { cacheResponse } from "../middleware/cache.js";
import { validate } from "../middleware/validate.js";
import { categorySchema, categoryUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", cacheResponse("categories", 300), listCategories);
router.post("/", authenticate, requireRole("admin", "editor"), validate(categorySchema), createCategory);
router.patch("/:id", authenticate, requireRole("admin", "editor"), validate(categoryUpdateSchema), updateCategory);
router.delete("/:id", authenticate, requireRole("admin"), deleteCategory);

export default router;