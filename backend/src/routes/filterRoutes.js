import { Router } from "express";
import { getFilterOptions } from "../controllers/filterController.js";

const router = Router();

// GET /api/filters
router.get("/", getFilterOptions);

export default router;
