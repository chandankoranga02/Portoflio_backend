import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNote);
router.put("/:id", updateNote);
router.patch("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
