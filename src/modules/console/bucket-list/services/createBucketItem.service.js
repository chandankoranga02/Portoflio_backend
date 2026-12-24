import BucketList from "../../../../models/BucketList.js";

const createBucketItemService = async ({
  category,
  name,
  rank,
  group,
  description,
  isCompleted,
}) => {
  const completedAt = isCompleted ? new Date() : null;
  return await BucketList.create({
    category,
    name,
    rank,
    group,
    description,
    isCompleted,
    completedAt,
  });
};

export default createBucketItemService;
