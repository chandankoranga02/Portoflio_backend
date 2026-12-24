import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllContacts);
router.get("/:id", getContactById);
router.post("/", createContact);
router.put("/:id", updateContact);
router.patch("/:id", updateContact);
router.delete("/:id", deleteContact);

export default router;
