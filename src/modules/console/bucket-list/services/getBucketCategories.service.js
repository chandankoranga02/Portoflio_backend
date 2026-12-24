import BucketList from "../../../../models/BucketList.js";

const getBucketCategoriesService = async () => {
  return await BucketList.distinct("category");
};

export default getBucketCategoriesService;
