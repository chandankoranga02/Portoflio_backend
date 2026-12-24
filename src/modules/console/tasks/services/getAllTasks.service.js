import Task from "../../../../models/Task.js";

const getAllTasksService = async ({ status, tag, search }) => {
  const query = {};
  if (status) query.status = status;
  if (tag) query.tags = tag;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ name: regex }, { description: regex }];
  }
  return await Task.find(query).sort({ deadline: 1, createdAt: -1 });
};

export default getAllTasksService;
