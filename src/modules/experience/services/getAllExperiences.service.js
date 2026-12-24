import Experience from "../../../models/Experience.js";

const getAllExperiencesService = async () => {
  return await Experience.find().sort({
    order: 1,
    createdAt: -1,
  });
};

export default getAllExperiencesService;
