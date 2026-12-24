import Project from "../../../models/Project.js";

const getVisibleProjectsService = async () => {
  return await Project.find({ isVisible: true }).sort({
    order: 1,
    createdAt: -1,
  });
};

export default getVisibleProjectsService;
