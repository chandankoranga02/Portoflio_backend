import Video from "../../../../models/Video.js";
import { deleteFromCloudinary } from "../../../../config/cloudinary.js";

const deleteVideoService = async (id) => {
  const video = await Video.findById(id);
  if (!video) return null;
  await deleteFromCloudinary(video.publicId, "video");
  await video.deleteOne();
  return video;
};

export default deleteVideoService;
