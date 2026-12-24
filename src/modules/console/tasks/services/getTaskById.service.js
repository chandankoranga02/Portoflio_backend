import Task from "../../../../models/Task.js";

const getTaskByIdService = async (id) => {
  return await Task.findById(id);
};

export default getTaskByIdService;
