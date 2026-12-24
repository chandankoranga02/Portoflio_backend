import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import { uploadSingleAnyFile } from "../../../config/multer.js";
import {
  getAllDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllDocuments);
router.get("/:id", getDocumentById);
router.post("/", uploadSingleAnyFile("file"), createDocument);
router.put("/:id", uploadSingleAnyFile("file"), updateDocument);
router.patch("/:id", uploadSingleAnyFile("file"), updateDocument);
router.delete("/:id", deleteDocument);

export default router;
