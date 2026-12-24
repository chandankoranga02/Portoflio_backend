import BucketList from "../../../../models/BucketList.js";

const updateBucketItemService = async (id, updates) => {
  const item = await BucketList.findById(id);
  if (!item) return null;
  if (updates.category !== undefined) item.category = updates.category;
  if (updates.name !== undefined) item.name = updates.name;
  if (updates.rank !== undefined) item.rank = updates.rank;
  if (updates.group !== undefined) item.group = updates.group;
  if (updates.description !== undefined) item.description = updates.description;
  if (updates.isCompleted !== undefined) {
    item.isCompleted = updates.isCompleted;
    item.completedAt = updates.isCompleted ? new Date() : null;
  }
  await item.save();
  return item;
};

export default updateBucketItemService;
