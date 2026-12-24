import EmailNotification from "../../../../models/EmailNotification.js";
import { removeEmailNotificationJob } from "../../../../queues/emailNotification.queue.js";

const deleteNotificationService = async (id) => {
  const doc = await EmailNotification.findById(id);
  if (!doc) return null;

  await removeEmailNotificationJob(doc.jobId);
  await doc.deleteOne();
  return doc;
};

export default deleteNotificationService;
