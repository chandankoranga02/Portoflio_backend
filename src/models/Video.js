import mongoose from "mongoose";

const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB

const videoSchema = new mongoose.Schema(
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
      required: [true, "Cloudinary video URL is required"],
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

    duration: {
      type: Number,
      default: 0, // seconds
      min: 0,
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
      required: [true, "Video size in bytes is required"],
      min: [0, "Video size cannot be negative"],
      max: [MAX_VIDEO_SIZE_BYTES, "Video size cannot exceed 100MB"],
    },

    thumbnailUrl: {
      type: String,
      default: "",
      trim: true,
    },

    resourceType: {
      type: String,
      default: "video",
      trim: true,
    },

    folder: {
      type: String,
      default: "console/videos",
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

videoSchema.index({ createdAt: -1 });

const Video = mongoose.model("Video", videoSchema);

export default Video;
