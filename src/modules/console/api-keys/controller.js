import getAllApiKeysService from "./services/getAllApiKeys.service.js";
import getApiKeyGroupsService from "./services/getApiKeyGroups.service.js";
import getApiKeyByIdService from "./services/getApiKeyById.service.js";
import createApiKeyService from "./services/createApiKey.service.js";
import updateApiKeyService from "./services/updateApiKey.service.js";
import deleteApiKeyService from "./services/deleteApiKey.service.js";
import { handleControllerError, parseArrayField, parseBoolean } from "../_helpers.js";

export const getAllApiKeys = async (req, res) => {
  try {
    const data = await getAllApiKeysService({
      group: req.query.group,
      tag: req.query.tag,
      search: req.query.search,
      reveal: parseBoolean(req.query.reveal) === true,
    });
    return res.status(200).json({ success: true, message: "API keys fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch API keys");
  }
};

export const getApiKeyGroups = async (req, res) => {
  try {
    const data = await getApiKeyGroupsService();
    return res.status(200).json({ success: true, message: "API key groups fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch API key groups");
  }
};

export const getApiKeyById = async (req, res) => {
  try {
    const data = await getApiKeyByIdService(
      req.params.id,
      parseBoolean(req.query.reveal) === true
    );
    if (!data) return res.status(404).json({ success: false, message: "API key not found" });
    return res.status(200).json({ success: true, message: "API key fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch API key");
  }
};

export const createApiKey = async (req, res) => {
  try {
    const data = await createApiKeyService({
      name: req.body.name,
      key: req.body.key,
      value: req.body.value,
      group: req.body.group,
      tags: parseArrayField(req.body.tags),
      description: req.body.description,
    });
    return res.status(201).json({ success: true, message: "API key created successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to create API key");
  }
};

export const updateApiKey = async (req, res) => {
  try {
    const data = await updateApiKeyService(req.params.id, {
      name: req.body.name,
      key: req.body.key,
      value: req.body.value,
      group: req.body.group,
      tags: parseArrayField(req.body.tags),
      description: req.body.description,
    });
    if (!data) return res.status(404).json({ success: false, message: "API key not found" });
    return res.status(200).json({ success: true, message: "API key updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update API key");
  }
};

export const deleteApiKey = async (req, res) => {
  try {
    const data = await deleteApiKeyService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "API key not found" });
    return res.status(200).json({ success: true, message: "API key deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete API key");
  }
};
