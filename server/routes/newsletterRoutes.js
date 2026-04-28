import { Router } from "express";
import { subscribeNewsletter } from "../controllers/newsletterController.js";
import { validate } from "../middleware/validate.js";
import { newsletterSchema } from "../validators/schemas.js";

const router = Router();

router.post("/", validate(newsletterSchema), subscribeNewsletter);

export default router;