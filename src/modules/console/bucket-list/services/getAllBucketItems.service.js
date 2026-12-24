import BucketList from "../../../../models/BucketList.js";

const getAllBucketItemsService = async ({ category, group, completed }) => {
  const query = {};
  if (category) query.category = category;
  if (group) query.group = group;
  if (completed !== undefined) query.isCompleted = completed;
  return await BucketList.find(query).sort({ rank: 1, createdAt: -1 });
};

export default getAllBucketItemsService;
