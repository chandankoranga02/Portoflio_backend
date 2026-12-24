import mongoose from "mongoose";

const passwordSchema = new mongoose.Schema(
  {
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
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

passwordSchema.index({ key: 1 });

const Password = mongoose.model("Password", passwordSchema);

export default Password;
