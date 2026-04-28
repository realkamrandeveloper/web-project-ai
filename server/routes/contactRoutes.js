import { Router } from "express";
import { sendContactMessage } from "../controllers/contactController.js";
import { validate } from "../middleware/validate.js";
import { contactSchema } from "../validators/schemas.js";

const router = Router();

router.post("/", validate(contactSchema), sendContactMessage);

export default router;