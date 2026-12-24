import EmailNotification from "../../../../models/EmailNotification.js";
import {
  enqueueEmailNotificationJob,
  removeEmailNotificationJob,
} from "../../../../queues/emailNotification.queue.js";

const updateNotificationService = async (id, updates) => {
  const doc = await EmailNotification.findById(id);
  if (!doc) return null;

  const scheduleChanged = updates.scheduledTime !== undefined;

  if (updates.fromEmail !== undefined) doc.fromEmail = updates.fromEmail;
  if (updates.toEmail !== undefined) doc.toEmail = updates.toEmail;
  if (updates.subject !== undefined) doc.subject = updates.subject;
  if (updates.bodyText !== undefined) doc.bodyText = updates.bodyText;
  if (scheduleChanged) doc.scheduledTime = updates.scheduledTime;

  if (scheduleChanged && doc.status === "scheduled") {
    try {
      await removeEmailNotificationJob(doc.jobId);
      doc.jobId = await enqueueEmailNotificationJob(doc._id, doc.scheduledTime);
    } catch (error) {
      console.warn("BullMQ reschedule skipped (check REDIS_URI):", error.message);
    }
  }

  await doc.save();
  return doc;
};

export default updateNotificationService;
