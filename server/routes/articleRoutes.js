import { Router } from "express";
import { createArticle, deleteArticle, getArticle, listArticles, updateArticle } from "../controllers/articleController.js";
import { authenticate, requireRole } from "../middleware/auth.js";
import { cacheResponse } from "../middleware/cache.js";
import { upload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import { articleCreateSchema, articleUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", cacheResponse((req) => `articles:${req.originalUrl}`, 45), listArticles);
router.get("/:slug", cacheResponse((req) => `article:${req.params.slug}`, 90), getArticle);
router.post("/", authenticate, requireRole("admin", "editor"), upload.single("imageFile"), validate(articleCreateSchema), createArticle);
router.patch("/:id", authenticate, requireRole("admin", "editor"), upload.single("imageFile"), validate(articleUpdateSchema), updateArticle);
router.delete("/:id", authenticate, requireRole("admin"), deleteArticle);

export default router;