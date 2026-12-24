import mongoose from "mongoose";

const emailNotificationSchema = new mongoose.Schema(
  {
    fromEmail: {
      type: String,
      required: [true, "Sender email is required"],
      lowercase: true,
      trim: true,
    },

    toEmail: {
      type: String,
      default: "chandan.koranga.2025@gmail.com",
      lowercase: true,
      trim: true,
    },

    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
    },

    bodyText: {
      type: String,
      required: [true, "Body text is required"],
    },

    scheduledTime: {
      type: Date,
      required: [true, "Scheduled time is required"],
      index: true,
    },

    // BullMQ / Redis background job tracking fields
    jobId: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["scheduled", "processing", "sent", "failed", "cancelled"],
      default: "scheduled",
      index: true,
    },

    sentAt: {
      type: Date,
      default: null,
    },

    attempts: {
      type: Number,
      default: 0,
      min: 0,
    },

    errorMessage: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

emailNotificationSchema.index({ status: 1, scheduledTime: 1 });

const EmailNotification = mongoose.model(
  "EmailNotification",
  emailNotificationSchema
);

export default EmailNotification;
