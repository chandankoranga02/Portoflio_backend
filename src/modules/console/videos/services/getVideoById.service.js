import Video from "../../../../models/Video.js";

const getVideoByIdService = async (id) => {
  return await Video.findById(id);
};

export default getVideoByIdService;
