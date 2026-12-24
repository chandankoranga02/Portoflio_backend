import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import {
  getAllApiKeys,
  getApiKeyGroups,
  getApiKeyById,
  createApiKey,
  updateApiKey,
  deleteApiKey,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllApiKeys);
router.get("/groups", getApiKeyGroups);
router.get("/:id", getApiKeyById);
router.post("/", createApiKey);
router.put("/:id", updateApiKey);
router.patch("/:id", updateApiKey);
router.delete("/:id", deleteApiKey);

export default router;
