import express from "express";
import {
  getVisibleProjects,
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from "./controller.js";
import verifyToken, { requireRole } from "../../middleware/auth.middleware.js";
import { uploadSingleImage } from "../../config/multer.js";

const router = express.Router();

router.get("/", getVisibleProjects);
router.get("/admin", verifyToken, requireRole("cms"), getAllProjects);
router.get("/:id", getProjectById);
router.post("/", verifyToken, requireRole("cms"), uploadSingleImage("image"), createProject);
router.put("/:id", verifyToken, requireRole("cms"), uploadSingleImage("image"), updateProject);
router.patch("/:id", verifyToken, requireRole("cms"), uploadSingleImage("image"), updateProject);
router.delete("/:id", verifyToken, requireRole("cms"), deleteProject);

export default router;
