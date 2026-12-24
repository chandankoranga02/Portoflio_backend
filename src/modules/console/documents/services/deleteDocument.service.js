import Document from "../../../../models/Document.js";
import { deleteFromCloudinary } from "../../../../config/cloudinary.js";

const deleteDocumentService = async (id) => {
  const doc = await Document.findById(id);
  if (!doc) return null;
  await deleteFromCloudinary(doc.publicId, doc.resourceType || "raw");
  await doc.deleteOne();
  return doc;
};

export default deleteDocumentService;
