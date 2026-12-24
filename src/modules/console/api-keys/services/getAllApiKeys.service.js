import ApiKey from "../../../../models/ApiKey.js";

const getAllApiKeysService = async ({ group, tag, search, reveal }) => {
  const query = {};
  if (group) query.group = group;
  if (tag) query.tags = tag;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ name: regex }, { key: regex }, { group: regex }, { description: regex }];
  }
  const finder = ApiKey.find(query).sort({ group: 1, name: 1 });
  if (reveal) finder.select("+value");
  return await finder;
};

export default getAllApiKeysService;
