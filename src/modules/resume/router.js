import express from "express";
import {
  getActiveResume,
  getAllResumes,
  createResume,
  updateResume,
  deleteResume,
} from "./controller.js";
import verifyToken, { requireRole } from "../../middleware/auth.middleware.js";
import { uploadSingleDocument } from "../../config/multer.js";

const router = express.Router();

router.get("/", getActiveResume);
router.get("/all", verifyToken, requireRole("cms"), getAllResumes);
router.post("/", verifyToken, requireRole("cms"), uploadSingleDocument("file"), createResume);
router.put("/:id", verifyToken, requireRole("cms"), uploadSingleDocument("file"), updateResume);
router.patch("/:id", verifyToken, requireRole("cms"), uploadSingleDocument("file"), updateResume);
router.delete("/:id", verifyToken, requireRole("cms"), deleteResume);

export default router;
