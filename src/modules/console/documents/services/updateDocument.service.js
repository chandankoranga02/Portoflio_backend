import Document from "../../../../models/Document.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../../../../config/cloudinary.js";

const updateDocumentService = async (
  id,
  { name, description, category, tags, file }
) => {
  const doc = await Document.findById(id);
  if (!doc) return null;

  if (file) {
    await deleteFromCloudinary(doc.publicId, doc.resourceType || "raw");
    const uploaded = await uploadToCloudinary(file, "console/documents", "auto");
    doc.url = uploaded.url;
    doc.publicId = uploaded.publicId;
    doc.mimeType = file.mimetype || "";
    doc.size = uploaded.size || file.size || 0;
    doc.resourceType = uploaded.resourceType || "auto";
  }

  if (name !== undefined) doc.name = name;
  if (description !== undefined) doc.description = description;
  if (category !== undefined) doc.category = category;
  if (tags !== undefined) doc.tags = tags;

  await doc.save();
  return doc;
};

export default updateDocumentService;
