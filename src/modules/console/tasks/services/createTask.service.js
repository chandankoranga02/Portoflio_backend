import Task from "../../../../models/Task.js";

const createTaskService = async ({
  name,
  description,
  deadline,
  status,
  tags,
}) => {
  return await Task.create({
    name,
    description,
    deadline: deadline || null,
    status,
    tags,
  });
};

export default createTaskService;
