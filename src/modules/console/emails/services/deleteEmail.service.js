import Email from "../../../../models/Email.js";
import { deleteFromCloudinary } from "../../../../config/cloudinary.js";

const deleteEmailService = async (id) => {
  const emailDoc = await Email.findById(id);
  if (!emailDoc) return null;
  for (const att of emailDoc.attachments || []) {
    if (att.publicId) {
      await deleteFromCloudinary(att.publicId, "raw");
    }
  }
  await emailDoc.deleteOne();
  return emailDoc;
};

export default deleteEmailService;
