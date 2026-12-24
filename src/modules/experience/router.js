import express from "express";
import {
  getVisibleExperiences,
  getAllExperiences,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience,
} from "./controller.js";
import verifyToken, { requireRole } from "../../middleware/auth.middleware.js";
import { uploadSingleImage } from "../../config/multer.js";

const router = express.Router();

router.get("/", getVisibleExperiences);
router.get("/admin", verifyToken, requireRole("cms"), getAllExperiences);
router.get("/:id", getExperienceById);
router.post("/", verifyToken, requireRole("cms"), uploadSingleImage("image"), createExperience);
router.put("/:id", verifyToken, requireRole("cms"), uploadSingleImage("image"), updateExperience);
router.patch("/:id", verifyToken, requireRole("cms"), uploadSingleImage("image"), updateExperience);
router.delete("/:id", verifyToken, requireRole("cms"), deleteExperience);

export default router;
