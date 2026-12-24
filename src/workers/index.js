import "dotenv/config";
import connectDB from "../config/mongodb.js";
import { startEmailNotificationWorker } from "./emailNotification.worker.js";

const startWorkers = async () => {
  await connectDB();
  startEmailNotificationWorker();
};

startWorkers().catch((error) => {
  console.error("Failed to start BullMQ workers:", error);
  process.exit(1);
});
