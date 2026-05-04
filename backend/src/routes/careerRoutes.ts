import { Router } from "express";
import { simulateCareerHandler } from "../controllers/careerController.js";

const router = Router();

router.post("/simulate", simulateCareerHandler);

export default router;
