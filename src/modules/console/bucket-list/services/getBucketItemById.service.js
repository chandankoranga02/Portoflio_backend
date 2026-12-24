import BucketList from "../../../../models/BucketList.js";

const getBucketItemByIdService = async (id) => {
  return await BucketList.findById(id);
};

export default getBucketItemByIdService;
