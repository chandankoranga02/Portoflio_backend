import Experience from "../../../models/Experience.js";

const deleteExperienceService = async (id) => {
  return await Experience.findByIdAndDelete(id);
};

export default deleteExperienceService;
