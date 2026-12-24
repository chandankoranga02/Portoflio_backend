import mongoose from "mongoose";

const attachmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
      trim: true,
    },
    url: {
      type: String,
      required: [true, "Attachment Cloudinary URL is required"],
      trim: true,
    },
    publicId: {
      type: String,
      default: "",
      trim: true,
    },
    mimeType: {
      type: String,
      default: "",
      trim: true,
    },
    size: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { _id: false }
);

const emailSchema = new mongoose.Schema(
  {
    fromEmail: {
      type: String,
      required: [true, "Sender email is required"],
      lowercase: true,
      trim: true,
    },

    toEmail: {
      type: String,
      required: [true, "Recipient email is required"],
      lowercase: true,
      trim: true,
    },

    subject: {
      type: String,
      required: [true, "Email subject is required"],
      trim: true,
    },

    body: {
      type: String,
      required: [true, "Email body is required"],
    },

    attachments: {
      type: [attachmentSchema],
      default: [],
    },

    sentDate: {
      type: Date,
      default: null,
    },

    isDraft: {
      type: Boolean,
      default: true,
    },

    status: {
      type: String,
      enum: ["draft", "sent", "failed"],
      default: "draft",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

emailSchema.index({ createdAt: -1 });

const Email = mongoose.model("Email", emailSchema);

export default Email;
