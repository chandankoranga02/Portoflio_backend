import BucketList from "../../../../models/BucketList.js";

const deleteBucketItemService = async (id) => {
  return await BucketList.findByIdAndDelete(id);
};

export default deleteBucketItemService;
