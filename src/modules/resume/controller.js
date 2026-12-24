import getActiveResumeService from "./services/getActiveResume.service.js";
import getAllResumesService from "./services/getAllResumes.service.js";
import createResumeService from "./services/createResume.service.js";
import updateResumeService from "./services/updateResume.service.js";
import deleteResumeService from "./services/deleteResume.service.js";

const parseBoolean = (value) => {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
};

export const getActiveResume = async (req, res) => {
  try {
    const resume = await getActiveResumeService();

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "No active resume found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Active resume fetched successfully",
      data: resume,
    });
  } catch (error) {
    console.error("Get active resume error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch active resume",
      error: error.message,
    });
  }
};

export const getAllResumes = async (req, res) => {
  try {
    const resumes = await getAllResumesService();

    return res.status(200).json({
      success: true,
      message: "Resumes fetched successfully",
      data: resumes,
    });
  } catch (error) {
    console.error("Get all resumes error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch resumes",
      error: error.message,
    });
  }
};

export const createResume = async (req, res) => {
  try {
    const { title, url } = req.body;
    const isActive = parseBoolean(req.body.isActive);
    const file = req.file;

    if (!file && !url) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Either a PDF file or a valid 'url' is required",
      });
    }

    const resume = await createResumeService({
      title,
      url,
      isActive: isActive !== undefined ? isActive : true,
      file,
    });

    return res.status(201).json({
      success: true,
      message: "Resume created successfully",
      data: resume,
    });
  } catch (error) {
    console.error("Create resume error:", error);
    const statusCode = error.name === "ValidationError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Validation failed" : "Failed to create resume",
      error: error.message,
    });
  }
};

export const updateResume = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, url } = req.body;
    const isActive = parseBoolean(req.body.isActive);
    const file = req.file;

    const resume = await updateResumeService(id, {
      title,
      url,
      isActive,
      file,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      data: resume,
    });
  } catch (error) {
    console.error("Update resume error:", error);
    const statusCode =
      error.name === "ValidationError" || error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Validation failed" : "Failed to update resume",
      error: error.message,
    });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;
    const resume = await deleteResumeService(id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
      data: resume,
    });
  } catch (error) {
    console.error("Delete resume error:", error);
    const statusCode = error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Invalid resume ID" : "Failed to delete resume",
      error: error.message,
    });
  }
};
