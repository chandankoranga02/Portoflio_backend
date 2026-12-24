import Video from "../../../../models/Video.js";
import { uploadToCloudinary } from "../../../../config/cloudinary.js";

const createVideoService = async ({ title, description, tags, folder, file }) => {
  const targetFolder = folder || "console/videos";
  const uploaded = await uploadToCloudinary(file, targetFolder, "video");
  return await Video.create({
    title,
    description,
    tags,
    folder: targetFolder,
    url: uploaded.url,
    publicId: uploaded.publicId,
    format: uploaded.format,
    duration: uploaded.duration,
    width: uploaded.width,
    height: uploaded.height,
    size: uploaded.size || file.size || 0,
    resourceType: "video",
  });
};

export default createVideoService;
