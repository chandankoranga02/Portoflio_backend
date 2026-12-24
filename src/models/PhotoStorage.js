import mongoose from "mongoose";

const photoStorageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    url: {
      type: String,
      required: [true, "Cloudinary URL is required"],
      trim: true,
    },

    publicId: {
      type: String,
      required: [true, "Cloudinary publicId is required"],
      unique: true,
      trim: true,
    },

    format: {
      type: String,
      default: "",
      trim: true,
    },

    width: {
      type: Number,
      default: 0,
    },

    height: {
      type: Number,
      default: 0,
    },

    size: {
      type: Number,
      default: 0, // bytes
      min: 0,
    },

    resourceType: {
      type: String,
      default: "image",
      trim: true,
    },

    folder: {
      type: String,
      default: "console/photos",
      trim: true,
    },

    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

photoStorageSchema.index({ createdAt: -1 });

const PhotoStorage = mongoose.model("PhotoStorage", photoStorageSchema);

export default PhotoStorage;
