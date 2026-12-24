import getAllVideosService from "./services/getAllVideos.service.js";
import getVideoByIdService from "./services/getVideoById.service.js";
import createVideoService from "./services/createVideo.service.js";
import updateVideoService from "./services/updateVideo.service.js";
import deleteVideoService from "./services/deleteVideo.service.js";
import { handleControllerError, parseArrayField } from "../_helpers.js";

export const getAllVideos = async (req, res) => {
  try {
    const data = await getAllVideosService({
      tag: req.query.tag,
      search: req.query.search,
    });
    return res.status(200).json({ success: true, message: "Videos fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch videos");
  }
};

export const getVideoById = async (req, res) => {
  try {
    const data = await getVideoByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Video not found" });
    return res.status(200).json({ success: true, message: "Video fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch video");
  }
};

export const createVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Video file is required (field name: 'video', max 100MB)",
      });
    }
    const data = await createVideoService({
      title: req.body.title,
      description: req.body.description,
      tags: parseArrayField(req.body.tags),
      folder: req.body.folder,
      file: req.file,
    });
    return res.status(201).json({ success: true, message: "Video uploaded successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to upload video");
  }
};

export const updateVideo = async (req, res) => {
  try {
    const data = await updateVideoService(req.params.id, {
      title: req.body.title,
      description: req.body.description,
      tags: parseArrayField(req.body.tags),
    });
    if (!data) return res.status(404).json({ success: false, message: "Video not found" });
    return res.status(200).json({ success: true, message: "Video updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update video");
  }
};

export const deleteVideo = async (req, res) => {
  try {
    const data = await deleteVideoService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Video not found" });
    return res.status(200).json({ success: true, message: "Video deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete video");
  }
};
