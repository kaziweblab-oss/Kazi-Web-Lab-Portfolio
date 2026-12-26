import express from "express";
import {
  createOrUpdateTechnologies,
  getTechnologies,
  removeTechnologies,
} from "../controller/technologies.controller.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import { verifyAdmin } from "../middleware/verifyAdmin.middleware.js";

const router = express.Router();

router.get("/", getTechnologies);

router.put("/", verifyToken, verifyAdmin, createOrUpdateTechnologies);

router.delete("/", verifyToken, verifyAdmin, removeTechnologies);

export default router;
