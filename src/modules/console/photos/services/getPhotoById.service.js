import PhotoStorage from "../../../../models/PhotoStorage.js";

const getPhotoByIdService = async (id) => {
  return await PhotoStorage.findById(id);
};

export default getPhotoByIdService;
