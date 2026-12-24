import mongoose from "mongoose";

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const linkSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Link name is required"],
      trim: true,
    },

    url: {
      type: String,
      required: [true, "Link URL is required"],
      trim: true,
      validate: {
        validator: isValidHttpUrl,
        message: "Field 'url' must be a valid http:// or https:// URL",
      },
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

linkSchema.index({ name: 1 });
linkSchema.index({ createdAt: -1 });

const Link = mongoose.model("Link", linkSchema);

export default Link;
