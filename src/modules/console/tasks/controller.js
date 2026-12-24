import getAllTasksService from "./services/getAllTasks.service.js";
import getTaskByIdService from "./services/getTaskById.service.js";
import createTaskService from "./services/createTask.service.js";
import updateTaskService from "./services/updateTask.service.js";
import updateTaskStatusService from "./services/updateTaskStatus.service.js";
import deleteTaskService from "./services/deleteTask.service.js";
import { handleControllerError, parseArrayField } from "../_helpers.js";

export const getAllTasks = async (req, res) => {
  try {
    const data = await getAllTasksService({
      status: req.query.status,
      tag: req.query.tag,
      search: req.query.search,
    });
    return res.status(200).json({ success: true, message: "Tasks fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch tasks");
  }
};

export const getTaskById = async (req, res) => {
  try {
    const data = await getTaskByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Task not found" });
    return res.status(200).json({ success: true, message: "Task fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch task");
  }
};

export const createTask = async (req, res) => {
  try {
    const data = await createTaskService({
      name: req.body.name,
      description: req.body.description,
      deadline: req.body.deadline,
      status: req.body.status,
      tags: parseArrayField(req.body.tags),
    });
    return res.status(201).json({ success: true, message: "Task created successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to create task");
  }
};

export const updateTask = async (req, res) => {
  try {
    const data = await updateTaskService(req.params.id, {
      name: req.body.name,
      description: req.body.description,
      deadline: req.body.deadline,
      status: req.body.status,
      tags: parseArrayField(req.body.tags),
    });
    if (!data) return res.status(404).json({ success: false, message: "Task not found" });
    return res.status(200).json({ success: true, message: "Task updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update task");
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const data = await updateTaskStatusService(req.params.id, req.body?.status);
    if (!data) return res.status(404).json({ success: false, message: "Task not found" });
    return res.status(200).json({ success: true, message: "Task status updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update task status");
  }
};

export const deleteTask = async (req, res) => {
  try {
    const data = await deleteTaskService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Task not found" });
    return res.status(200).json({ success: true, message: "Task deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete task");
  }
};
