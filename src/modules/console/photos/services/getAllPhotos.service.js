import PhotoStorage from "../../../../models/PhotoStorage.js";

const getAllPhotosService = async ({ tag, search, folder }) => {
  const query = {};
  if (tag) query.tags = tag;
  if (folder) query.folder = folder;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ title: regex }, { description: regex }];
  }
  return await PhotoStorage.find(query).sort({ createdAt: -1 });
};

export default getAllPhotosService;
