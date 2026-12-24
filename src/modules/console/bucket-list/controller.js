import getAllBucketItemsService from "./services/getAllBucketItems.service.js";
import getBucketCategoriesService from "./services/getBucketCategories.service.js";
import getBucketItemByIdService from "./services/getBucketItemById.service.js";
import createBucketItemService from "./services/createBucketItem.service.js";
import updateBucketItemService from "./services/updateBucketItem.service.js";
import toggleBucketItemService from "./services/toggleBucketItem.service.js";
import deleteBucketItemService from "./services/deleteBucketItem.service.js";
import { handleControllerError, parseBoolean, parseNumber } from "../_helpers.js";

export const getAllBucketItems = async (req, res) => {
  try {
    const data = await getAllBucketItemsService({
      category: req.query.category,
      group: req.query.group,
      completed: parseBoolean(req.query.completed),
    });
    return res.status(200).json({ success: true, message: "Bucket list fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch bucket list");
  }
};

export const getBucketCategories = async (req, res) => {
  try {
    const data = await getBucketCategoriesService();
    return res.status(200).json({ success: true, message: "Categories fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch categories");
  }
};

export const getBucketItemById = async (req, res) => {
  try {
    const data = await getBucketItemByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Bucket list item not found" });
    return res.status(200).json({ success: true, message: "Bucket list item fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch bucket list item");
  }
};

export const createBucketItem = async (req, res) => {
  try {
    const data = await createBucketItemService({
      category: req.body.category,
      name: req.body.name,
      rank: parseNumber(req.body.rank),
      group: req.body.group,
      description: req.body.description,
      isCompleted: parseBoolean(req.body.isCompleted),
    });
    return res.status(201).json({ success: true, message: "Bucket list item created successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to create bucket list item");
  }
};

export const updateBucketItem = async (req, res) => {
  try {
    const data = await updateBucketItemService(req.params.id, {
      category: req.body.category,
      name: req.body.name,
      rank: parseNumber(req.body.rank),
      group: req.body.group,
      description: req.body.description,
      isCompleted: parseBoolean(req.body.isCompleted),
    });
    if (!data) return res.status(404).json({ success: false, message: "Bucket list item not found" });
    return res.status(200).json({ success: true, message: "Bucket list item updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update bucket list item");
  }
};

export const toggleBucketItem = async (req, res) => {
  try {
    const data = await toggleBucketItemService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Bucket list item not found" });
    return res.status(200).json({ success: true, message: "Bucket list item toggled successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to toggle bucket list item");
  }
};

export const deleteBucketItem = async (req, res) => {
  try {
    const data = await deleteBucketItemService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Bucket list item not found" });
    return res.status(200).json({ success: true, message: "Bucket list item deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete bucket list item");
  }
};
