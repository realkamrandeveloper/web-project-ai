import { Router } from "express";
import { createUser, deleteUser, listUsers, updateUser } from "../controllers/userController.js";
import { authenticate, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { userCreateSchema, userUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.use(authenticate, requireRole("admin"));
router.get("/", listUsers);
router.post("/", validate(userCreateSchema), createUser);
router.patch("/:id", validate(userUpdateSchema), updateUser);
router.delete("/:id", deleteUser);

export default router;