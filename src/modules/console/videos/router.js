import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import { uploadSingleVideo } from "../../../config/multer.js";
import {
  getAllVideos,
  getVideoById,
  createVideo,
  updateVideo,
  deleteVideo,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllVideos);
router.get("/:id", getVideoById);
router.post("/", uploadSingleVideo("video"), createVideo);
router.put("/:id", updateVideo);
router.patch("/:id", updateVideo);
router.delete("/:id", deleteVideo);

export default router;
