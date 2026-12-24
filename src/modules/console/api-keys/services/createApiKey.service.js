import ApiKey from "../../../../models/ApiKey.js";

const createApiKeyService = async ({
  name,
  key,
  value,
  group,
  tags,
  description,
}) => {
  return await ApiKey.create({ name, key, value, group, tags, description });
};

export default createApiKeyService;
