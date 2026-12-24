import BucketList from "../../../../models/BucketList.js";

const toggleBucketItemService = async (id) => {
  const item = await BucketList.findById(id);
  if (!item) return null;
  item.isCompleted = !item.isCompleted;
  item.completedAt = item.isCompleted ? new Date() : null;
  await item.save();
  return item;
};

export default toggleBucketItemService;
