import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import {
  getAllNotifications,
  getNotificationById,
  createNotification,
  updateNotification,
  cancelNotification,
  deleteNotification,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllNotifications);
router.get("/:id", getNotificationById);
router.post("/", createNotification);
router.put("/:id", updateNotification);
router.patch("/:id", updateNotification);
router.post("/:id/cancel", cancelNotification);
router.delete("/:id", deleteNotification);

export default router;
