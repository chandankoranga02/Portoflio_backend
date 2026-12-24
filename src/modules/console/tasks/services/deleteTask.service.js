import Task from "../../../../models/Task.js";

const deleteTaskService = async (id) => {
  return await Task.findByIdAndDelete(id);
};

export default deleteTaskService;
