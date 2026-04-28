import { Router } from "express";
import { createComment, deleteComment, listComments } from "../controllers/commentController.js";
import { authenticate, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { commentCreateSchema } from "../validators/schemas.js";

const router = Router();

router.get("/:articleId", listComments);
router.post("/:articleId", validate(commentCreateSchema), createComment);
router.delete("/:id", authenticate, requireRole("admin", "editor"), deleteComment);

export default router;