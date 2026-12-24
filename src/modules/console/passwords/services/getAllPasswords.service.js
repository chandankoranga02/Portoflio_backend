import Password from "../../../../models/Password.js";

const getAllPasswordsService = async ({ tag, search, reveal }) => {
  const query = {};
  if (tag) query.tags = tag;
  if (search) query.key = new RegExp(search, "i");
  const finder = Password.find(query).sort({ key: 1 });
  if (reveal) finder.select("+value");
  return await finder;
};

export default getAllPasswordsService;
