import getAllNotesService from "./services/getAllNotes.service.js";
import getNoteByIdService from "./services/getNoteById.service.js";
import createNoteService from "./services/createNote.service.js";
import updateNoteService from "./services/updateNote.service.js";
import deleteNoteService from "./services/deleteNote.service.js";
import { handleControllerError, parseArrayField } from "../_helpers.js";

export const getAllNotes = async (req, res) => {
  try {
    const data = await getAllNotesService({
      tag: req.query.tag,
      search: req.query.search,
    });
    return res.status(200).json({ success: true, message: "Notes fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch notes");
  }
};

export const getNoteById = async (req, res) => {
  try {
    const data = await getNoteByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Note not found" });
    return res.status(200).json({ success: true, message: "Note fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch note");
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, body, color } = req.body;
    const data = await createNoteService({
      title,
      body,
      tags: parseArrayField(req.body.tags),
      color,
    });
    return res.status(201).json({ success: true, message: "Note created successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to create note");
  }
};

export const updateNote = async (req, res) => {
  try {
    const data = await updateNoteService(req.params.id, {
      title: req.body.title,
      body: req.body.body,
      tags: parseArrayField(req.body.tags),
      color: req.body.color,
    });
    if (!data) return res.status(404).json({ success: false, message: "Note not found" });
    return res.status(200).json({ success: true, message: "Note updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update note");
  }
};

export const deleteNote = async (req, res) => {
  try {
    const data = await deleteNoteService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Note not found" });
    return res.status(200).json({ success: true, message: "Note deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete note");
  }
};
