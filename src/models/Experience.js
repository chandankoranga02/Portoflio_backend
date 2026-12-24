import mongoose from "mongoose";

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const isValidImageOrPath = (value) => {
  if (typeof value !== "string" || value.trim().length === 0) return false;
  return value.startsWith("/") || isValidHttpUrl(value);
};

const experienceSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
    },

    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true,
    },

    duration: {
      type: String,
      required: [true, "Duration is required"],
      trim: true,
    },

    desc: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    tech: {
      type: [String],
      required: [true, "Tech stack is required"],
      default: [],
      set: (values) =>
        Array.isArray(values)
          ? values.map((item) => (typeof item === "string" ? item.trim() : item))
          : values,
      validate: {
        validator: (values) =>
          Array.isArray(values) &&
          values.every((item) => typeof item === "string" && item.length > 0),
        message: "Field 'tech' must contain non-empty strings",
      },
    },

    image: {
      type: String,
      required: [true, "Image URL or path is required"],
      trim: true,
      validate: {
        validator: isValidImageOrPath,
        message: "Field 'image' must be a valid http(s) URL or relative path",
      },
    },

    live: {
      type: String,
      default: "",
      trim: true,
      validate: {
        validator: (value) => !value || isValidHttpUrl(value),
        message: "Field 'live' must be a valid http:// or https:// URL",
      },
    },

    order: {
      type: Number,
      default: 0,
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

experienceSchema.index({ isVisible: 1, order: 1, createdAt: -1 });

const Experience = mongoose.model("Experience", experienceSchema);

export default Experience;
