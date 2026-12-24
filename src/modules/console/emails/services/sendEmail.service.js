import Email from "../../../../models/Email.js";
import resend from "../../../../config/resend.js";
import { getDefaultFromEmail, uploadAttachments } from "./emailHelpers.js";

const sendEmailService = async ({
  fromEmail,
  toEmail,
  subject,
  body,
  files = [],
}) => {
  const sender = fromEmail || getDefaultFromEmail();
  const attachments = await uploadAttachments(files);

  const emailDoc = await Email.create({
    fromEmail: sender,
    toEmail,
    subject,
    body,
    attachments,
    isDraft: false,
    status: "draft",
  });

  const { error } = await resend.emails.send({
    from: sender,
    to: toEmail,
    subject,
    html: body,
    attachments: attachments.map((att) => ({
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

export default sendEmailService;
