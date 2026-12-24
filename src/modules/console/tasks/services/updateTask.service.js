import Task from "../../../../models/Task.js";

const updateTaskService = async (id, updates) => {
  const task = await Task.findById(id);
  if (!task) return null;
  if (updates.name !== undefined) task.name = updates.name;
  if (updates.description !== undefined) task.description = updates.description;
  if (updates.deadline !== undefined) task.deadline = updates.deadline || null;
  if (updates.status !== undefined) task.status = updates.status;
  if (updates.tags !== undefined) task.tags = updates.tags;
  await task.save();
  return task;
};

export default updateTaskService;
