import Video from "../../../../models/Video.js";

const updateVideoService = async (id, { title, description, tags }) => {
  const video = await Video.findById(id);
  if (!video) return null;
  if (title !== undefined) video.title = title;
  if (description !== undefined) video.description = description;
  if (tags !== undefined) video.tags = tags;
  await video.save();
  return video;
};

export default updateVideoService;
