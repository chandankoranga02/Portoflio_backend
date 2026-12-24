import Task from "../../../../models/Task.js";

const updateTaskStatusService = async (id, status) => {
  const task = await Task.findById(id);
  if (!task) return null;
  task.status = status || (task.status === "completed" ? "pending" : "completed");
  await task.save();
  return task;
};

export default updateTaskStatusService;
