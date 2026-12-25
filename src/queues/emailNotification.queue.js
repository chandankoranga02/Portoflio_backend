import { Queue } from "bullmq";
import { getRedisConnection, isRedisConfigured } from "../config/redis.js";

export const EMAIL_NOTIFICATION_QUEUE_NAME = "email-notifications";

let queueInstance = null;

export const getEmailNotificationQueue = () => {
  if (!isRedisConfigured()) {
    throw new Error("REDIS_URI is not configured in .env");
  }
  if (!queueInstance) {
    queueInstance = new Queue(EMAIL_NOTIFICATION_QUEUE_NAME, {
      connection: getRedisConnection(),
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 5000,
        },
        removeOnComplete: { count: 100 },
        removeOnFail: { count: 200 },
      },
    });
  }
  return queueInstance;
};

export const isBullMqEnabled = () =>
  process.env.BULLMQ_ENABLED === "true" && isRedisConfigured();

export const enqueueEmailNotificationJob = async (notificationId, scheduledTime) => {
  if (!isBullMqEnabled()) {
    return "";
  }
  const queue = getEmailNotificationQueue();
  const delay = Math.max(0, new Date(scheduledTime).getTime() - Date.now());
  const job = await queue.add(
    "send-scheduled-email",
    { notificationId: String(notificationId) },
    { delay }
  );
  return String(job.id);
};

export const removeEmailNotificationJob = async (jobId) => {
  if (!jobId || !isBullMqEnabled()) return;
  try {
    const queue = getEmailNotificationQueue();
    const job = await queue.getJob(String(jobId));
    if (job) {
      await job.remove();
    }
  } catch (error) {
    console.warn("Could not remove BullMQ job:", error.message);
  }
};
