import { Router } from "express";
import { listNationsHandler } from "../controllers/nationController.js";

const router = Router();

router.get("/nations", listNationsHandler);

export default router;
