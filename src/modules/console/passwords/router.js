import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import {
  getAllPasswords,
  getPasswordById,
  createPassword,
  updatePassword,
  deletePassword,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllPasswords);
router.get("/:id", getPasswordById);
router.post("/", createPassword);
router.put("/:id", updatePassword);
router.patch("/:id", updatePassword);
router.delete("/:id", deletePassword);

export default router;
