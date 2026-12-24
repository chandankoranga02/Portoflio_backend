import { Worker } from "bullmq";
import EmailNotification from "../models/EmailNotification.js";
import resend from "../config/resend.js";
import { createRedisConnection } from "../config/redis.js";
import { EMAIL_NOTIFICATION_QUEUE_NAME } from "../queues/emailNotification.queue.js";

export const startEmailNotificationWorker = () => {
  const worker = new Worker(
    EMAIL_NOTIFICATION_QUEUE_NAME,
    async (job) => {
      const { notificationId } = job.data;
      const doc = await EmailNotification.findById(notificationId);

      if (!doc || doc.status === "cancelled") {
        return { skipped: true, reason: doc ? "cancelled" : "not_found" };
      }

      doc.status = "processing";
      doc.attempts = (doc.attempts || 0) + 1;
      await doc.save();

      const fromEmail =
        doc.fromEmail || process.env.EMAIL_FROM || "Console <noreply@appnests.in>";

      const { error } = await resend.emails.send({
        from: fromEmail,
        to: doc.toEmail,
        subject: doc.subject,
        text: doc.bodyText,
      });

      if (error) {
        doc.errorMessage = error.message || "Failed to send scheduled email";
        doc.status = "failed";
        await doc.save();
        throw new Error(doc.errorMessage);
      }

      doc.status = "sent";
      doc.sentAt = new Date();
      doc.errorMessage = "";
      await doc.save();

      return { sent: true, notificationId: String(doc._id) };
    },
    {
      connection: createRedisConnection(),
      concurrency: 5,
    }
  );

  worker.on("completed", (job, result) => {
    console.log(`[EmailNotificationWorker] Job ${job.id} completed:`, result);
  });

  worker.on("failed", (job, err) => {
    console.error(`[EmailNotificationWorker] Job ${job?.id} failed:`, err.message);
  });

  console.log("Email notification BullMQ worker started");
  return worker;
};
