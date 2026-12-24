import getAllLinksService from "./services/getAllLinks.service.js";
import getLinkByIdService from "./services/getLinkById.service.js";
import createLinkService from "./services/createLink.service.js";
import updateLinkService from "./services/updateLink.service.js";
import deleteLinkService from "./services/deleteLink.service.js";
import { handleControllerError } from "../_helpers.js";

export const getAllLinks = async (req, res) => {
  try {
    const data = await getAllLinksService({
      category: req.query.category,
      search: req.query.search,
    });
    return res.status(200).json({ success: true, message: "Links fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch links");
  }
};

export const getLinkById = async (req, res) => {
  try {
    const data = await getLinkByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Link not found" });
    return res.status(200).json({ success: true, message: "Link fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch link");
  }
};

export const createLink = async (req, res) => {
  try {
    const { name, url, description, category } = req.body;
    const data = await createLinkService({ name, url, description, category });
    return res.status(201).json({ success: true, message: "Link created successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to create link");
  }
};

export const updateLink = async (req, res) => {
  try {
    const data = await updateLinkService(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: "Link not found" });
    return res.status(200).json({ success: true, message: "Link updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update link");
  }
};

export const deleteLink = async (req, res) => {
  try {
    const data = await deleteLinkService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Link not found" });
    return res.status(200).json({ success: true, message: "Link deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete link");
  }
};
