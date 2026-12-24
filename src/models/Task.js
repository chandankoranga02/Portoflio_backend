import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Task name is required"],
      trim: true,
    },

    dateOfCreation: {
      type: Date,
      default: Date.now,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    deadline: {
      type: Date,
      default: null, // optional
    },

    status: {
      type: String,
      enum: ["completed", "pending"],
      default: "pending",
      index: true,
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

taskSchema.index({ status: 1, deadline: 1 });

const Task = mongoose.model("Task", taskSchema);

export default Task;
