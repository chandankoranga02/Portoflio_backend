import Video from "../../../../models/Video.js";

const getAllVideosService = async ({ tag, search }) => {
  const query = {};
  if (tag) query.tags = tag;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ title: regex }, { description: regex }];
  }
  return await Video.find(query).sort({ createdAt: -1 });
};

export default getAllVideosService;
