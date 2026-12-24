import getVisibleProjectsService from "./services/getVisibleProjects.service.js";
import getAllProjectsService from "./services/getAllProjects.service.js";
import getProjectByIdService from "./services/getProjectById.service.js";
import createProjectService from "./services/createProject.service.js";
import updateProjectService from "./services/updateProject.service.js";
import deleteProjectService from "./services/deleteProject.service.js";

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

export const getVisibleProjects = async (req, res) => {
  try {
    const projects = await getVisibleProjectsService();

    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      data: projects,
    });
  } catch (error) {
    console.error("Get visible projects error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
      error: error.message,
    });
  }
};

export const getAllProjects = async (req, res) => {
  try {
    const projects = await getAllProjectsService();

    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      data: projects,
    });
  } catch (error) {
    console.error("Get all projects error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
      error: error.message,
    });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await getProjectByIdService(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project fetched successfully",
      data: project,
    });
  } catch (error) {
    console.error("Get project by ID error:", error);
    const statusCode = error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Invalid project ID" : "Failed to fetch project",
      error: error.message,
    });
  }
};

export const createProject = async (req, res) => {
  try {
    const { name, desc, image, github, live } = req.body;
    const imageFile = req.file;

    if (!imageFile && !image) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Either an image file or an 'image' URL/path is required",
      });
    }

    const project = await createProjectService({
      name,
      desc,
      tech: parseArrayField(req.body.tech),
      image,
      imageFile,
      github,
      live,
      order: parseNumber(req.body.order),
      isVisible: parseBoolean(req.body.isVisible),
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    console.error("Create project error:", error);
    const statusCode = error.name === "ValidationError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Validation failed" : "Failed to create project",
      error: error.message,
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, desc, image, github, live } = req.body;
    const imageFile = req.file;

    const project = await updateProjectService(id, {
      name,
      desc,
      tech: parseArrayField(req.body.tech),
      image,
      imageFile,
      github,
      live,
      order: parseNumber(req.body.order),
      isVisible: parseBoolean(req.body.isVisible),
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    console.error("Update project error:", error);
    const statusCode =
      error.name === "ValidationError" || error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Validation failed" : "Failed to update project",
      error: error.message,
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await deleteProjectService(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
      data: project,
    });
  } catch (error) {
    console.error("Delete project error:", error);
    const statusCode = error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: statusCode === 400 ? "Invalid project ID" : "Failed to delete project",
      error: error.message,
    });
  }
};
