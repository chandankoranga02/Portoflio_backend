import EmailNotification from "../../../../models/EmailNotification.js";
import { enqueueEmailNotificationJob } from "../../../../queues/emailNotification.queue.js";

const getDefaultFromEmail = () =>
  process.env.EMAIL_FROM || "Console <noreply@appnests.in>";

const createNotificationService = async ({
  fromEmail,
  toEmail,
  subject,
  bodyText,
  scheduledTime,
}) => {
  const doc = await EmailNotification.create({
    fromEmail: fromEmail || getDefaultFromEmail(),
    toEmail: toEmail || undefined, // falls back to model default chandan.koranga.2025@gmail.com
    subject,
    bodyText,
    scheduledTime,
    status: "scheduled",
  });

  try {
    const jobId = await enqueueEmailNotificationJob(doc._id, doc.scheduledTime);
    doc.jobId = jobId;
    await doc.save();
  } catch (error) {
    console.warn("BullMQ enqueue skipped (check REDIS_URI):", error.message);
  }

  return doc;
};

export default createNotificationService;
