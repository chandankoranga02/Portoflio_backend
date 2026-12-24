import getVisibleExperiencesService from "./services/getVisibleExperiences.service.js";
import getAllExperiencesService from "./services/getAllExperiences.service.js";
import getExperienceByIdService from "./services/getExperienceById.service.js";
import createExperienceService from "./services/createExperience.service.js";
import updateExperienceService from "./services/updateExperience.service.js";
import deleteExperienceService from "./services/deleteExperience.service.js";

const parseArrayField = (field) => {
  if (field === undefined) return undefined;
  if (Array.isArray(field)) return field;
  if (typeof field === "string") {
    const trimmed = field.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed;
      } catch {
        // fallback to comma-separated parsing
      }
    }
    return trimmed
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return field;
};

const parseBoolean = (value) => {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
};

const parseNumber = (value) => {
  if (value === undefined || value === "") return undefined;
  const num = Number(value);
  return Number.isNaN(num) ? value : num;
};

export const getVisibleExperiences = async (req, res) => {
  try {
    const experiences = await getVisibleExperiencesService();

    return res.status(200).json({
      success: true,
      message: "Experiences fetched successfully",
      data: experiences,
    });
  } catch (error) {
    console.error("Get visible experiences error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch experiences",
      error: error.message,
    });
  }
};

export const getAllExperiences = async (req, res) => {
  try {
    const experiences = await getAllExperiencesService();

    return res.status(200).json({
      success: true,
      message: "Experiences fetched successfully",
      data: experiences,
    });
  } catch (error) {
    console.error("Get all experiences error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch experiences",
      error: error.message,
    });
  }
};

export const getExperienceById = async (req, res) => {
  try {
    const { id } = req.params;
    const experience = await getExperienceByIdService(id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Experience fetched successfully",
      data: experience,
    });
  } catch (error) {
    console.error("Get experience by ID error:", error);
    const statusCode = error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Invalid experience ID" : "Failed to fetch experience",
      error: error.message,
    });
  }
};

export const createExperience = async (req, res) => {
  try {
    const { role, company, duration, desc, image, live } = req.body;
    const imageFile = req.file;

    if (!imageFile && !image) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Either an image file or an 'image' URL/path is required",
      });
    }

    const experience = await createExperienceService({
      role,
      company,
      duration,
      desc,
      tech: parseArrayField(req.body.tech),
      image,
      imageFile,
      live,
      order: parseNumber(req.body.order),
      isVisible: parseBoolean(req.body.isVisible),
    });

    return res.status(201).json({
      success: true,
      message: "Experience created successfully",
      data: experience,
    });
  } catch (error) {
    console.error("Create experience error:", error);
    const statusCode = error.name === "ValidationError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Validation failed" : "Failed to create experience",
      error: error.message,
    });
  }
};

export const updateExperience = async (req, res) => {
  try {
    const { id } = req.params;
    const { role, company, duration, desc, image, live } = req.body;
    const imageFile = req.file;

    const experience = await updateExperienceService(id, {
      role,
      company,
      duration,
      desc,
      tech: parseArrayField(req.body.tech),
      image,
      imageFile,
      live,
      order: parseNumber(req.body.order),
      isVisible: parseBoolean(req.body.isVisible),
    });

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Experience updated successfully",
      data: experience,
    });
  } catch (error) {
    console.error("Update experience error:", error);
    const statusCode =
      error.name === "ValidationError" || error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Validation failed" : "Failed to update experience",
      error: error.message,
    });
  }
};

export const deleteExperience = async (req, res) => {
  try {
    const { id } = req.params;
    const experience = await deleteExperienceService(id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Experience deleted successfully",
      data: experience,
    });
  } catch (error) {
    console.error("Delete experience error:", error);
    const statusCode = error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Invalid experience ID" : "Failed to delete experience",
      error: error.message,
    });
  }
};
