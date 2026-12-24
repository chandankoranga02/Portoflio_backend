import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Document name is required"],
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

    mimeType: {
      type: String,
      default: "",
      trim: true,
    },

    size: {
      type: Number,
      default: 0, // bytes
      min: 0,
    },

    resourceType: {
      type: String,
      default: "raw", // supports any file type on Cloudinary
      trim: true,
    },


    category: {
      type: String,
      default: "",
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

documentSchema.index({ name: 1 });
documentSchema.index({ createdAt: -1 });

const Document = mongoose.model("Document", documentSchema);

export default Document;
