import ApiKey from "../../../../models/ApiKey.js";

const getApiKeyGroupsService = async () => {
  return await ApiKey.aggregate([
    { $group: { _id: "$group", count: { $sum: 1 } } },
    { $project: { _id: 0, group: "$_id", count: 1 } },
    { $sort: { group: 1 } },
  ]);
};

export default getApiKeyGroupsService;
