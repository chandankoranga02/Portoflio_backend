import Email from "../../../../models/Email.js";
import { getDefaultFromEmail, uploadAttachments } from "./emailHelpers.js";

const createDraftEmailService = async ({
  fromEmail,
  toEmail,
  subject,
  body,
  files = [],
}) => {
  const attachments = await uploadAttachments(files);
  return await Email.create({
    fromEmail: fromEmail || getDefaultFromEmail(),
    toEmail,
    subject,
    body,
    attachments,
    isDraft: true,
    status: "draft",
    sentDate: null,
  });
};

export default createDraftEmailService;
