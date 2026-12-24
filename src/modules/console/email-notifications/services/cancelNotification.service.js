import EmailNotification from "../../../../models/EmailNotification.js";
import { removeEmailNotificationJob } from "../../../../queues/emailNotification.queue.js";

const cancelNotificationService = async (id) => {
  const doc = await EmailNotification.findById(id);
  if (!doc) return null;

  await removeEmailNotificationJob(doc.jobId);
  doc.status = "cancelled";
  doc.jobId = "";
  await doc.save();
  return doc;
};

export default cancelNotificationService;
