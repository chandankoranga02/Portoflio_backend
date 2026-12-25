import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./src/config/mongodb.js";
// BullMQ / Redis temporarily disabled to prevent Upstash free-tier command drain
// import { isRedisConfigured } from "./src/config/redis.js";
// import { startEmailNotificationWorker } from "./src/workers/emailNotification.worker.js";


import AuthRouter from "./src/modules/auth/auth.router.js";
import ResumeRouter from "./src/modules/resume/router.js";
import ExperienceRouter from "./src/modules/experience/router.js";
import ProjectRouter from "./src/modules/project/router.js";
import ConsoleRouter from "./src/modules/console/index.js";
const app = express();

// Middleware
const allowedOrigins = [
  "https://chandankoranga.in",
  "https://www.chandankoranga.in",
  "http://localhost:3000",
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database
connectDB();

// Background Workers (BullMQ) — disabled to stop idle Upstash Redis polling
// Set BULLMQ_ENABLED=true and uncomment imports above to re-enable
// if (process.env.BULLMQ_ENABLED === "true" && isRedisConfigured() && process.env.DISABLE_WORKER !== "true") {
//   try {
//     startEmailNotificationWorker();
//   } catch (error) {
//     console.error("Failed to start BullMQ worker:", error.message);
//   }
// }

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "healthy"});
});


// Central Routes 
app.use("/api/v1/auth", AuthRouter);
app.use("/api/resume", ResumeRouter);
app.use("/api/experiences", ExperienceRouter);
app.use("/api/projects", ProjectRouter);
app.use("/api/console", ConsoleRouter);


// Port
const PORT = process.env.PORT || 5000;

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
export { server };

