import getAllDocumentsService from "./services/getAllDocuments.service.js";
import getDocumentByIdService from "./services/getDocumentById.service.js";
import createDocumentService from "./services/createDocument.service.js";
import updateDocumentService from "./services/updateDocument.service.js";
import deleteDocumentService from "./services/deleteDocument.service.js";
import { handleControllerError, parseArrayField } from "../_helpers.js";

export const getAllDocuments = async (req, res) => {
  try {
    const data = await getAllDocumentsService({
      category: req.query.category,
      tag: req.query.tag,
      search: req.query.search,
    });
    return res.status(200).json({ success: true, message: "Documents fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch documents");
  }
};

export const getDocumentById = async (req, res) => {
  try {
    const data = await getDocumentByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Document not found" });
    return res.status(200).json({ success: true, message: "Document fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch document");
  }
};

export const createDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Document file is required (field name: 'file')",
      });
    }
    const data = await createDocumentService({
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      tags: parseArrayField(req.body.tags),
      file: req.file,
    });
    return res.status(201).json({ success: true, message: "Document uploaded successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to upload document");
  }
};

export const updateDocument = async (req, res) => {
  try {
    const data = await updateDocumentService(req.params.id, {
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      tags: parseArrayField(req.body.tags),
      file: req.file,
    });
    if (!data) return res.status(404).json({ success: false, message: "Document not found" });
    return res.status(200).json({ success: true, message: "Document updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update document");
  }
};

export const deleteDocument = async (req, res) => {
  try {
    const data = await deleteDocumentService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Document not found" });
    return res.status(200).json({ success: true, message: "Document deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete document");
  }
};
