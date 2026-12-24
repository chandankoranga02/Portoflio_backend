import PhotoStorage from "../../../../models/PhotoStorage.js";
import { deleteFromCloudinary } from "../../../../config/cloudinary.js";

const deletePhotoService = async (id) => {
  const photo = await PhotoStorage.findById(id);
  if (!photo) return null;
  await deleteFromCloudinary(photo.publicId, photo.resourceType || "image");
  await photo.deleteOne();
  return photo;
};

export default deletePhotoService;
