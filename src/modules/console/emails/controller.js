import getAllEmailsService from "./services/getAllEmails.service.js";
import getEmailByIdService from "./services/getEmailById.service.js";
import createDraftEmailService from "./services/createDraftEmail.service.js";
import sendEmailService from "./services/sendEmail.service.js";
import updateDraftEmailService from "./services/updateDraftEmail.service.js";
import sendDraftByIdService from "./services/sendDraftById.service.js";
import deleteEmailService from "./services/deleteEmail.service.js";
import { handleControllerError } from "../_helpers.js";

export const getAllEmails = async (req, res) => {
  try {
    const data = await getAllEmailsService({
      status: req.query.status,
      search: req.query.search,
    });
    return res.status(200).json({ success: true, message: "Emails fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch emails");
  }
};

export const getEmailById = async (req, res) => {
  try {
    const data = await getEmailByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Email not found" });
    return res.status(200).json({ success: true, message: "Email fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch email");
  }
};

export const createDraftEmail = async (req, res) => {
  try {
    const data = await createDraftEmailService({
      fromEmail: req.body.fromEmail,
      toEmail: req.body.toEmail,
      subject: req.body.subject,
      body: req.body.body,
      files: req.files || [],
    });
    return res.status(201).json({ success: true, message: "Email draft saved successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to save email draft");
  }
};

export const sendEmail = async (req, res) => {
  try {
    const data = await sendEmailService({
      fromEmail: req.body.fromEmail,
      toEmail: req.body.toEmail,
      subject: req.body.subject,
      body: req.body.body,
      files: req.files || [],
    });
    return res.status(201).json({ success: true, message: "Email sent successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to send email");
  }
};

export const updateDraftEmail = async (req, res) => {
  try {
    const data = await updateDraftEmailService(req.params.id, {
      fromEmail: req.body.fromEmail,
      toEmail: req.body.toEmail,
      subject: req.body.subject,
      body: req.body.body,
      files: req.files || [],
    });
    if (!data) return res.status(404).json({ success: false, message: "Email not found" });
    return res.status(200).json({ success: true, message: "Email updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update email");
  }
};

export const sendDraftById = async (req, res) => {
  try {
    const data = await sendDraftByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Email not found" });
    return res.status(200).json({ success: true, message: "Email sent successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to send draft email");
  }
};

export const deleteEmail = async (req, res) => {
  try {
    const data = await deleteEmailService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Email not found" });
    return res.status(200).json({ success: true, message: "Email deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete email");
  }
};
