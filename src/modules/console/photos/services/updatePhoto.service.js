import PhotoStorage from "../../../../models/PhotoStorage.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../../../../config/cloudinary.js";

const updatePhotoService = async (id, { title, description, tags, file }) => {
  const photo = await PhotoStorage.findById(id);
  if (!photo) return null;

  if (file) {
    await deleteFromCloudinary(photo.publicId, photo.resourceType || "image");
    const uploaded = await uploadToCloudinary(
      file,
      photo.folder || "console/photos",
      "image"
    );
    photo.url = uploaded.url;
    photo.publicId = uploaded.publicId;
    photo.format = uploaded.format;
    photo.width = uploaded.width;
    photo.height = uploaded.height;
    photo.size = uploaded.size || file.size || 0;
    photo.resourceType = uploaded.resourceType || "image";
  }

  if (title !== undefined) photo.title = title;
  if (description !== undefined) photo.description = description;
  if (tags !== undefined) photo.tags = tags;

  await photo.save();
  return photo;
};

export default updatePhotoService;
