import Email from "../../../../models/Email.js";
import { uploadAttachments } from "./emailHelpers.js";

const updateDraftEmailService = async (
  id,
  { fromEmail, toEmail, subject, body, files = [] }
) => {
  const emailDoc = await Email.findById(id);
  if (!emailDoc) return null;

  if (fromEmail !== undefined) emailDoc.fromEmail = fromEmail;
  if (toEmail !== undefined) emailDoc.toEmail = toEmail;
  if (subject !== undefined) emailDoc.subject = subject;
  if (body !== undefined) emailDoc.body = body;
  if (files.length > 0) {
    const newAttachments = await uploadAttachments(files);
    emailDoc.attachments = [...emailDoc.attachments, ...newAttachments];
  }

  await emailDoc.save();
  return emailDoc;
};

export default updateDraftEmailService;
