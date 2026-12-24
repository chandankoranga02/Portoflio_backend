import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import { uploadSingleImage } from "../../../config/multer.js";
import {
  getAllPhotos,
  getPhotoById,
  createPhoto,
  updatePhoto,
  deletePhoto,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllPhotos);
router.get("/:id", getPhotoById);
router.post("/", uploadSingleImage("image"), createPhoto);
router.put("/:id", uploadSingleImage("image"), updatePhoto);
router.patch("/:id", uploadSingleImage("image"), updatePhoto);
router.delete("/:id", deletePhoto);

export default router;
