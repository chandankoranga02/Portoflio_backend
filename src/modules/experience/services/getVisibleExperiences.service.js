import Experience from "../../../models/Experience.js";

const getVisibleExperiencesService = async () => {
  return await Experience.find({ isVisible: true }).sort({
    order: 1,
    createdAt: -1,
  });
};

export default getVisibleExperiencesService;
