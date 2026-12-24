import Email from "../../../../models/Email.js";
import resend from "../../../../config/resend.js";
import { getDefaultFromEmail } from "./emailHelpers.js";

const sendDraftByIdService = async (id) => {
  const emailDoc = await Email.findById(id);
  if (!emailDoc) return null;

  const sender = emailDoc.fromEmail || getDefaultFromEmail();
  const { error } = await resend.emails.send({
    from: sender,
    to: emailDoc.toEmail,
    subject: emailDoc.subject,
    html: emailDoc.body,
    attachments: (emailDoc.attachments || []).map((att) => ({
      filename: att.name || "attachment",
      path: att.url,
    })),
  });

  if (error) {
    emailDoc.status = "failed";
    await emailDoc.save();
    throw new Error(error.message || "Failed to send email via Resend");
  }

  emailDoc.status = "sent";
  emailDoc.isDraft = false;
  emailDoc.sentDate = new Date();
  await emailDoc.save();
  return emailDoc;
};

export default sendDraftByIdService;
