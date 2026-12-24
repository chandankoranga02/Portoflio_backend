import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import { uploadMultipleAnyFiles } from "../../../config/multer.js";
import {
  getAllEmails,
  getEmailById,
  createDraftEmail,
  sendEmail,
  updateDraftEmail,
  sendDraftById,
  deleteEmail,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllEmails);
router.get("/:id", getEmailById);
router.post("/draft", uploadMultipleAnyFiles("attachments", 5), createDraftEmail);
router.post("/send", uploadMultipleAnyFiles("attachments", 5), sendEmail);
router.put("/:id", uploadMultipleAnyFiles("attachments", 5), updateDraftEmail);
router.patch("/:id", uploadMultipleAnyFiles("attachments", 5), updateDraftEmail);
router.post("/:id/send", sendDraftById);
router.delete("/:id", deleteEmail);

export default router;
