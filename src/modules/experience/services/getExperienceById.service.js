import Experience from "../../../models/Experience.js";

const getExperienceByIdService = async (id) => {
  return await Experience.findById(id);
};

export default getExperienceByIdService;
