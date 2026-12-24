import { uploadToCloudinary } from "../../../../config/cloudinary.js";

export const getDefaultFromEmail = () =>
  process.env.EMAIL_FROM || "Console <noreply@appnests.in>";

export const uploadAttachments = async (files = []) => {
  const uploaded = [];
  for (const file of files) {
    const result = await uploadToCloudinary(file, "console/email-attachments", "auto");
    uploaded.push({
      name: file.originalname || "",
      url: result.url,
      publicId: result.publicId,
      mimeType: file.mimetype || "",
      size: result.size || file.size || 0,
    });
  }
  return uploaded;
};
