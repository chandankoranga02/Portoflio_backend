import mongoose from "mongoose";

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const resumeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "Resume",
      trim: true,
    },

    url: {
      type: String,
      required: [true, "Resume URL is required"],
      trim: true,
      validate: {
        validator: isValidHttpUrl,
        message: "Field 'url' must be a valid http:// or https:// URL",
      },
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
