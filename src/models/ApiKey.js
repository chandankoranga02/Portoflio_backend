import mongoose from "mongoose";

const apiKeySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    key: {
      type: String,
      required: [true, "Key is required"],
      trim: true,
    },

    value: {
      type: String,
      required: [true, "Value is required"],
      select: false, // hidden by default; encrypt before saving in service layer
    },

    group: {
      type: String,
      default: "",
      trim: true,
      index: true, // e.g., "Cloudinary" to group multiple keys under one provider
    },

    tags: {
      type: [String],
      default: [],
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

apiKeySchema.index({ group: 1, name: 1 });

const ApiKey = mongoose.model("ApiKey", apiKeySchema);

export default ApiKey;
