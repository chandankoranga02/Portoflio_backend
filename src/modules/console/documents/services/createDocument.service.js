import Document from "../../../../models/Document.js";
import { uploadToCloudinary } from "../../../../config/cloudinary.js";

const createDocumentService = async ({
  name,
  description,
  category,
  tags,
  file,
}) => {
  const uploaded = await uploadToCloudinary(file, "console/documents", "auto");
  return await Document.create({
    name: name || file.originalname,
    description,
    category,
    tags,
    url: uploaded.url,
    publicId: uploaded.publicId,
    mimeType: file.mimetype || "",
    size: uploaded.size || file.size || 0,
    resourceType: uploaded.resourceType || "auto",
  });
};

export default createDocumentService;
