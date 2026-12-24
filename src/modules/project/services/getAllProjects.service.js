import Project from "../../../models/Project.js";

const getAllProjectsService = async () => {
  return await Project.find().sort({
    order: 1,
    createdAt: -1,
  });
};

export default getAllProjectsService;
