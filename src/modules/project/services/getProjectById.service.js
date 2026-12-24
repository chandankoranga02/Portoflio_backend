import Project from "../../../models/Project.js";

const getProjectByIdService = async (id) => {
  return await Project.findById(id);
};

export default getProjectByIdService;
