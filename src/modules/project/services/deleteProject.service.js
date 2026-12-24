import Project from "../../../models/Project.js";

const deleteProjectService = async (id) => {
  return await Project.findByIdAndDelete(id);
};

export default deleteProjectService;
