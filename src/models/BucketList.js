import mongoose from "mongoose";

const bucketListSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      index: true,
    },

    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },

    rank: {
      type: Number,
      default: 0,
      index: true,
    },

    group: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    isCompleted: {
      type: Boolean,
      default: false,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

bucketListSchema.index({ category: 1, rank: 1 });

const BucketList = mongoose.model("BucketList", bucketListSchema);

export default BucketList;
