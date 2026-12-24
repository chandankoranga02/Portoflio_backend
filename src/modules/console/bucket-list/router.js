import express from "express";
import verifyToken, { requireRole } from "../../../middleware/auth.middleware.js";
import {
  getAllBucketItems,
  getBucketCategories,
  getBucketItemById,
  createBucketItem,
  updateBucketItem,
  toggleBucketItem,
  deleteBucketItem,
} from "./controller.js";

const router = express.Router();

router.use(verifyToken, requireRole("console"));

router.get("/", getAllBucketItems);
router.get("/categories", getBucketCategories);
router.get("/:id", getBucketItemById);
router.post("/", createBucketItem);
router.put("/:id", updateBucketItem);
router.patch("/:id", updateBucketItem);
router.patch("/:id/toggle", toggleBucketItem);
router.delete("/:id", deleteBucketItem);

export default router;
