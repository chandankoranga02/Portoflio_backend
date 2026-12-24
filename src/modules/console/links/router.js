import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import {
  getAllLinks,
  getLinkById,
  createLink,
  updateLink,
  deleteLink,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllLinks);
router.get("/:id", getLinkById);
router.post("/", createLink);
router.put("/:id", updateLink);
router.patch("/:id", updateLink);
router.delete("/:id", deleteLink);

export default router;
