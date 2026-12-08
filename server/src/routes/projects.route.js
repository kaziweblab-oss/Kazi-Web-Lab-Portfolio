import express from "express";
import {
  createProject,
  deleteProject,
  getAllProject,
  getProject,
  getRecentProject,
  updateProject,
} from "../controller/project.controller.js";
import { verifyAdmin } from "../middleware/verifyAdmin.middleware.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import { uploadProjectThumbnail } from "../middleware/multer.middleware.js";

const router = express.Router();

// public routes here
router.get("/", getAllProject);
router.get("/recent-projects", getRecentProject);
router.get("/:id", getProject);

// protected routes here
router.post(
  "/",
  verifyToken,
  verifyAdmin,
  uploadProjectThumbnail,
  createProject,
);
router.delete("/:id", verifyToken, verifyAdmin, deleteProject);
router.patch(
  "/:id",
  verifyToken,
  verifyAdmin,
  uploadProjectThumbnail,
  updateProject,
);

export default router;
