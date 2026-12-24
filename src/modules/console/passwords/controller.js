import getAllPasswordsService from "./services/getAllPasswords.service.js";
import getPasswordByIdService from "./services/getPasswordById.service.js";
import createPasswordService from "./services/createPassword.service.js";
import updatePasswordService from "./services/updatePassword.service.js";
import deletePasswordService from "./services/deletePassword.service.js";
import { handleControllerError, parseArrayField, parseBoolean } from "../_helpers.js";

export const getAllPasswords = async (req, res) => {
  try {
    const data = await getAllPasswordsService({
      tag: req.query.tag,
      search: req.query.search,
      reveal: parseBoolean(req.query.reveal) === true,
    });
    return res.status(200).json({ success: true, message: "Passwords fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch passwords");
  }
};

export const getPasswordById = async (req, res) => {
  try {
    const data = await getPasswordByIdService(
      req.params.id,
      parseBoolean(req.query.reveal) === true
    );
    if (!data) return res.status(404).json({ success: false, message: "Password entry not found" });
    return res.status(200).json({ success: true, message: "Password entry fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch password entry");
  }
};

export const createPassword = async (req, res) => {
  try {
    const data = await createPasswordService({
      key: req.body.key,
      value: req.body.value,
      tags: parseArrayField(req.body.tags),
    });
    return res.status(201).json({ success: true, message: "Password entry created successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to create password entry");
  }
};

export const updatePassword = async (req, res) => {
  try {
    const data = await updatePasswordService(req.params.id, {
      key: req.body.key,
      value: req.body.value,
      tags: parseArrayField(req.body.tags),
    });
    if (!data) return res.status(404).json({ success: false, message: "Password entry not found" });
    return res.status(200).json({ success: true, message: "Password entry updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update password entry");
  }
};

export const deletePassword = async (req, res) => {
  try {
    const data = await deletePasswordService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Password entry not found" });
    return res.status(200).json({ success: true, message: "Password entry deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete password entry");
  }
};
