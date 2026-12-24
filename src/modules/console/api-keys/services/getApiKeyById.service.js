import ApiKey from "../../../../models/ApiKey.js";

const getApiKeyByIdService = async (id, reveal = false) => {
  const finder = ApiKey.findById(id);
  if (reveal) finder.select("+value");
  return await finder;
};

export default getApiKeyByIdService;
