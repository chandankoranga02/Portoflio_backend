import getAllPhotosService from "./services/getAllPhotos.service.js";
import getPhotoByIdService from "./services/getPhotoById.service.js";
import createPhotoService from "./services/createPhoto.service.js";
import updatePhotoService from "./services/updatePhoto.service.js";
import deletePhotoService from "./services/deletePhoto.service.js";
import { handleControllerError, parseArrayField } from "../_helpers.js";

export const getAllPhotos = async (req, res) => {
  try {
    const data = await getAllPhotosService({
      tag: req.query.tag,
      search: req.query.search,
      folder: req.query.folder,
    });
    return res.status(200).json({ success: true, message: "Photos fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch photos");
  }
};

export const getPhotoById = async (req, res) => {
  try {
    const data = await getPhotoByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Photo not found" });
    return res.status(200).json({ success: true, message: "Photo fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch photo");
  }
};

export const createPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Photo file is required (field name: 'image')",
      });
    }
    const data = await createPhotoService({
      title: req.body.title,
      description: req.body.description,
      tags: parseArrayField(req.body.tags),
      folder: req.body.folder,
      file: req.file,
    });
    return res.status(201).json({ success: true, message: "Photo uploaded successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to upload photo");
  }
};

export const updatePhoto = async (req, res) => {
  try {
    const data = await updatePhotoService(req.params.id, {
      title: req.body.title,
      description: req.body.description,
      tags: parseArrayField(req.body.tags),
      file: req.file,
    });
    if (!data) return res.status(404).json({ success: false, message: "Photo not found" });
    return res.status(200).json({ success: true, message: "Photo updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update photo");
  }
};

export const deletePhoto = async (req, res) => {
  try {
    const data = await deletePhotoService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Photo not found" });
    return res.status(200).json({ success: true, message: "Photo deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete photo");
  }
};
