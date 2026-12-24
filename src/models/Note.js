import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Note title is required"],
      trim: true,
    },

    body: {
      type: String,
      required: [true, "Note body is required"],
    },

    tags: {
      type: [String],
      default: [],
    },


    color: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

noteSchema.index({ updatedAt: -1 });

const Note = mongoose.model("Note", noteSchema);

export default Note;
