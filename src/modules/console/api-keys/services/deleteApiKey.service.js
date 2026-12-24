import ApiKey from "../../../../models/ApiKey.js";

const deleteApiKeyService = async (id) => {
  return await ApiKey.findByIdAndDelete(id);
};

export default deleteApiKeyService;
