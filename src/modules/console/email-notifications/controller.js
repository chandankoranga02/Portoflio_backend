import getAllNotificationsService from "./services/getAllNotifications.service.js";
import getNotificationByIdService from "./services/getNotificationById.service.js";
import createNotificationService from "./services/createNotification.service.js";
import updateNotificationService from "./services/updateNotification.service.js";
import cancelNotificationService from "./services/cancelNotification.service.js";
import deleteNotificationService from "./services/deleteNotification.service.js";
import { handleControllerError } from "../_helpers.js";

export const getAllNotifications = async (req, res) => {
  try {
    const data = await getAllNotificationsService({ status: req.query.status });
    return res.status(200).json({ success: true, message: "Email notifications fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch email notifications");
  }
};

export const getNotificationById = async (req, res) => {
  try {
    const data = await getNotificationByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Email notification not found" });
    return res.status(200).json({ success: true, message: "Email notification fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch email notification");
  }
};

export const createNotification = async (req, res) => {
  try {
    const data = await createNotificationService({
      fromEmail: req.body.fromEmail,
      toEmail: req.body.toEmail,
      subject: req.body.subject,
      bodyText: req.body.bodyText,
      scheduledTime: req.body.scheduledTime,
    });
    return res.status(201).json({ success: true, message: "Email notification scheduled successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to schedule email notification");
  }
};

export const updateNotification = async (req, res) => {
  try {
    const data = await updateNotificationService(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: "Email notification not found" });
    return res.status(200).json({ success: true, message: "Email notification updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update email notification");
  }
};

export const cancelNotification = async (req, res) => {
  try {
    const data = await cancelNotificationService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Email notification not found" });
    return res.status(200).json({ success: true, message: "Email notification cancelled successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to cancel email notification");
  }
};

export const deleteNotification = async (req, res) => {
  try {
    const data = await deleteNotificationService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Email notification not found" });
    return res.status(200).json({ success: true, message: "Email notification deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete email notification");
  }
};
