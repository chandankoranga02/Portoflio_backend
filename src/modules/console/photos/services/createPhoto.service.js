import PhotoStorage from "../../../../models/PhotoStorage.js";
import { uploadToCloudinary } from "../../../../config/cloudinary.js";

const createPhotoService = async ({ title, description, tags, folder, file }) => {
  const targetFolder = folder || "console/photos";
  const uploaded = await uploadToCloudinary(file, targetFolder, "image");
  return await PhotoStorage.create({
    title,
    description,
    tags,
    folder: targetFolder,
    url: uploaded.url,
    publicId: uploaded.publicId,
    format: uploaded.format,
    width: uploaded.width,
    height: uploaded.height,
    size: uploaded.size || file.size || 0,
    resourceType: uploaded.resourceType || "image",
  });
};

export default createPhotoService;
