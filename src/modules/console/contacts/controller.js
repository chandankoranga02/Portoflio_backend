import getAllContactsService from "./services/getAllContacts.service.js";
import getContactByIdService from "./services/getContactById.service.js";
import createContactService from "./services/createContact.service.js";
import updateContactService from "./services/updateContact.service.js";
import deleteContactService from "./services/deleteContact.service.js";
import { handleControllerError } from "../_helpers.js";

export const getAllContacts = async (req, res) => {
  try {
    const data = await getAllContactsService(req.query.search);
    return res.status(200).json({ success: true, message: "Contacts fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch contacts");
  }
};

export const getContactById = async (req, res) => {
  try {
    const data = await getContactByIdService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Contact not found" });
    return res.status(200).json({ success: true, message: "Contact fetched successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to fetch contact");
  }
};

export const createContact = async (req, res) => {
  try {
    const { name, phoneNumber, email } = req.body;
    const data = await createContactService({ name, phoneNumber, email });
    return res.status(201).json({ success: true, message: "Contact created successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to create contact");
  }
};

export const updateContact = async (req, res) => {
  try {
    const data = await updateContactService(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: "Contact not found" });
    return res.status(200).json({ success: true, message: "Contact updated successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update contact");
  }
};

export const deleteContact = async (req, res) => {
  try {
    const data = await deleteContactService(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Contact not found" });
    return res.status(200).json({ success: true, message: "Contact deleted successfully", data });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete contact");
  }
};
