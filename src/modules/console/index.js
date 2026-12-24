import express from "express";
import verifyToken, { requireRole } from "../../middleware/auth.middleware.js";

import Contact from "../../models/Contact.js";
import PhotoStorage from "../../models/PhotoStorage.js";
import Video from "../../models/Video.js";
import Document from "../../models/Document.js";
import Email from "../../models/Email.js";
import Note from "../../models/Note.js";
import Link from "../../models/Link.js";
import Password from "../../models/Password.js";
import EmailNotification from "../../models/EmailNotification.js";
import ApiKey from "../../models/ApiKey.js";
import BucketList from "../../models/BucketList.js";
import Task from "../../models/Task.js";

import ContactsRouter from "./contacts/router.js";
import PhotosRouter from "./photos/router.js";
import VideosRouter from "./videos/router.js";
import DocumentsRouter from "./documents/router.js";
import EmailsRouter from "./emails/router.js";
import NotesRouter from "./notes/router.js";
import LinksRouter from "./links/router.js";
import PasswordsRouter from "./passwords/router.js";
import EmailNotificationsRouter from "./email-notifications/router.js";
import ApiKeysRouter from "./api-keys/router.js";
import BucketListRouter from "./bucket-list/router.js";
import TasksRouter from "./tasks/router.js";

const router = express.Router();

// Dashboard summary endpoint
router.get("/overview", verifyToken, requireRole("console"), async (req, res) => {
  try {
    const [
      contacts,
      photos,
      videos,
      documents,
      emails,
      notes,
      links,
      passwords,
      scheduledNotifications,
      apiKeys,
      bucketTotal,
      bucketCompleted,
      tasksPending,
      tasksCompleted,
    ] = await Promise.all([
      Contact.countDocuments(),
      PhotoStorage.countDocuments(),
      Video.countDocuments(),
      Document.countDocuments(),
      Email.countDocuments(),
      Note.countDocuments(),
      Link.countDocuments(),
      Password.countDocuments(),
      EmailNotification.countDocuments({ status: "scheduled" }),
      ApiKey.countDocuments(),
      BucketList.countDocuments(),
      BucketList.countDocuments({ isCompleted: true }),
      Task.countDocuments({ status: "pending" }),
      Task.countDocuments({ status: "completed" }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Console overview fetched successfully",
      data: {
        contacts,
        photos,
        videos,
        documents,
        emails,
        notes,
        links,
        passwords,
        scheduledNotifications,
        apiKeys,
        bucketList: { total: bucketTotal, completed: bucketCompleted },
        tasks: { pending: tasksPending, completed: tasksCompleted },
      },
    });
  } catch (error) {
    console.error("Console overview error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch console overview",
      error: error.message,
    });
  }
});

router.use("/contacts", ContactsRouter);
router.use("/photos", PhotosRouter);
router.use("/videos", VideosRouter);
router.use("/documents", DocumentsRouter);
router.use("/emails", EmailsRouter);
router.use("/notes", NotesRouter);
router.use("/links", LinksRouter);
router.use("/passwords", PasswordsRouter);
router.use("/email-notifications", EmailNotificationsRouter);
router.use("/api-keys", ApiKeysRouter);
router.use("/bucket-list", BucketListRouter);
router.use("/tasks", TasksRouter);

export default router;
