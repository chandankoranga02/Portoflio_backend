# Personal Console API Plan (`planned.md`)

Complete API & architecture plan for all **12 Console features**.  
Every console endpoint will be protected by **`verifyToken` + `requireRole("console")`** so only a `console` JWT can access them.

---

## Project Folder & Service Structure

Follows your exact feature + service-based architecture:

```text
src/
├── config/
│   ├── cloudinary.js          # existing (add video/raw resource_type support)
│   ├── mongodb.js             # existing
│   ├── multer.js              # existing (extend with video 100MB + any-file upload)
│   └── resend.js              # existing (used for Email & EmailNotification)
├── middleware/
│   ├── auth.middleware.js     # existing (verifyToken + requireRole("console"))
│   └── ratelimiter.js         # existing
├── models/                    # all 12 models already created
└── modules/
    └── console/               # (or flat under src/modules/<feature>/)
        ├── contacts/          # router.js, controller.js, services/*.service.js
        ├── photos/
        ├── videos/
        ├── documents/
        ├── emails/
        ├── notes/
        ├── links/
        ├── passwords/
        ├── email-notifications/
        ├── api-keys/
        ├── bucket-list/
        └── tasks/
```

Every feature follows:
- `router.js` — Express routes + `verifyToken`, `requireRole("console")`, and Multer middleware where needed.
- `controller.js` — request parsing, basic validation, standard `{ success, message, data }` responses.
- `services/<action>.service.js` — one focused file per operation (e.g. `createContact.service.js`, `getAllContacts.service.js`, `updateContact.service.js`, `deleteContact.service.js`).

> **Note:** Base prefix can be `/api/console/...` (e.g. `/api/console/contacts`, `/api/console/tasks`) to keep it cleanly separated from public/CMS routes (`/api/resume`, `/api/experiences`, `/api/projects`).

---

## Planned APIs for All 12 Console Features

### 1. Contacts (`/api/console/contacts`)
Model: `Contact.js` (`name`, `phoneNumber`, `email`)
- `GET /` — list all contacts (optional `?search=` by name/phone/email)
- `GET /:id` — get single contact
- `POST /` — create contact
- `PATCH /:id` — update contact
- `DELETE /:id` — delete contact

---

### 2. Photo Storage (`/api/console/photos`)
Model: `PhotoStorage.js` (Cloudinary `url`, `publicId`, `format`, `width`, `height`, `size`, `folder`, `tags`, `title`, `description`)
- `GET /` — list photos (optional `?tag=`, `?search=`, `?folder=`)
- `GET /:id` — get single photo metadata
- `POST /` — upload photo (`multipart/form-data`, field `image`, max 5–10MB) → Cloudinary → save metadata in MongoDB
- `PATCH /:id` — update metadata (`title`, `description`, `tags`) or replace photo
- `DELETE /:id` — delete from Cloudinary (using `publicId`) **and** MongoDB

---

### 3. Videos (`/api/console/videos`)
Model: `Video.js` (Cloudinary `url`, `publicId`, `format`, `duration`, `width`, `height`, `size` max 100MB, `thumbnailUrl`, `tags`)
- `GET /` — list videos (optional `?tag=`, `?search=`)
- `GET /:id` — get single video metadata
- `POST /` — upload video (`multipart/form-data`, field `video`, max **100MB**, `resource_type: "video"`) → Cloudinary → save metadata in MongoDB
- `PATCH /:id` — update metadata (`title`, `description`, `tags`)
- `DELETE /:id` — delete from Cloudinary (`resource_type: "video"`) **and** MongoDB

---

### 4. Documents (`/api/console/documents`)
Model: `Document.js` (any file type; Cloudinary `url`, `publicId`, `mimeType`, `size`, `resourceType: "raw"`, `category`, `tags`)
- `GET /` — list documents (optional `?category=`, `?tag=`, `?search=`)
- `GET /:id` — get single document metadata
- `POST /` — upload any file type (`multipart/form-data`, field `file`, `resource_type: "raw"`) → Cloudinary → save metadata in MongoDB
- `PATCH /:id` — update metadata (`name`, `description`, `category`, `tags`) or replace file
- `DELETE /:id` — delete from Cloudinary (`resource_type: "raw"`) **and** MongoDB

---

### 5. Emails (`/api/console/emails`)
Model: `Email.js` (`fromEmail`, `toEmail`, `subject`, `body`, `attachments[]`, `sentDate`, `isDraft`, `status`)
- `GET /` — list emails (optional `?status=draft|sent|failed`, `?search=`)
- `GET /:id` — get single email
- `POST /draft` — save email as draft (with optional attachment uploads to Cloudinary)
- `POST /send` — send email immediately via **Resend**, upload optional attachments to Cloudinary, save record with `status: "sent"`, `isDraft: false`, `sentDate`
- `PATCH /:id` — edit draft (fields and/or attachments)
- `POST /:id/send` — send an existing draft via Resend
- `DELETE /:id` — delete email record (and clean up Cloudinary attachments if desired)

---

### 6. Notes (`/api/console/notes`)
Model: `Note.js` (`title`, `body`, `tags`, `color`)
- `GET /` — list notes (optional `?tag=`, `?search=`, sorted by `updatedAt` desc)
- `GET /:id` — get single note
- `POST /` — create note
- `PATCH /:id` — update note
- `DELETE /:id` — delete note

> **Reminder:** Fix the stale index in `src/models/Note.js` line 33 (`isPinned` was removed from the schema).

---

### 7. Links (`/api/console/links`)
Model: `Link.js` (`name`, `url`, `description`, `category`)
- `GET /` — list links (optional `?category=`, `?search=`)
- `GET /:id` — get single link
- `POST /` — create link (validates `http://` or `https://`)
- `PATCH /:id` — update link
- `DELETE /:id` — delete link

---

### 8. Passwords (`/api/console/passwords`)
Model: `Password.js` (`key`, `value` with `select: false`, `tags`)
- `GET /` — list saved password entries (returns `key`, `tags`, timestamps — **value hidden** by default)
- `GET /:id` — get single entry metadata (optional `?reveal=true` to return decrypted value)
- `POST /` — create entry (encrypt `value` with AES-256-GCM before saving)
- `PATCH /:id` — update `key`, `tags`, or `value` (re-encrypts if updated)
- `DELETE /:id` — delete entry

*(Requires a separate `ENCRYPTION_KEY` in `.env` so passwords aren't stored in plain text.)*

---

### 9. Email Notifications (`/api/console/email-notifications`)
Model: `EmailNotification.js` (`fromEmail`, `toEmail` default `chandan.koranga.2025@gmail.com`, `subject`, `bodyText`, `scheduledTime`, `jobId`, `status`, `sentAt`, `attempts`, `errorMessage`)
- `GET /` — list scheduled/past notifications (optional `?status=scheduled|processing|sent|failed|cancelled`)
- `GET /:id` — get single notification
- `POST /` — schedule a new email notification (adds delayed job to **BullMQ + Redis**, stores `jobId` & `status: "scheduled"`)
- `PATCH /:id` — reschedule/edit a pending notification (removes old BullMQ job & queues updated one)
- `POST /:id/cancel` — cancel a scheduled notification (removes BullMQ job, sets `status: "cancelled"`)
- `DELETE /:id` — delete notification record (and remove BullMQ job if still queued)

*(When ready for this module, we'll add `bullmq` + `ioredis` and a clean worker file — no change needed until you confirm.)*

---

### 10. API Keys (`/api/console/api-keys`)
Model: `ApiKey.js` (`name`, `key`, `value` with `select: false`, `group`, `tags`, `description`)
- `GET /` — list API keys (optional `?group=`, `?tag=`, `?search=`; `value` hidden by default)
- `GET /groups` — list distinct groups with counts (e.g. `Cloudinary: 3`)
- `GET /:id` — get single API key (optional `?reveal=true` to return decrypted value)
- `POST /` — create API key (encrypt `value` before saving)
- `PATCH /:id` — update `name`, `key`, `group`, `tags`, `description`, or `value`
- `DELETE /:id` — delete API key

---

### 11. Bucket List (`/api/console/bucket-list`)
Model: `BucketList.js` (`category`, `name`, `rank`, `group`, `description`, `isCompleted`, `completedAt`)
- `GET /` — list items (optional `?category=`, `?group=`, `?completed=true|false`, sorted by `rank` asc)
- `GET /categories` — list distinct categories
- `GET /:id` — get single item
- `POST /` — create item
- `PATCH /:id` — update item fields or rank
- `PATCH /:id/toggle` — toggle `isCompleted` (auto-sets/clears `completedAt`)
- `DELETE /:id` — delete item

---

### 12. Tasks (`/api/console/tasks`)
Model: `Task.js` (`name`, `dateOfCreation`, `description`, `deadline`, `status` [`completed` | `pending`], `tags`)
- `GET /` — list tasks (optional `?status=pending|completed`, `?tag=`, `?search=`, sorted by `deadline` asc, `createdAt` desc)
- `GET /:id` — get single task
- `POST /` — create task
- `PATCH /:id` — update task fields
- `PATCH /:id/status` — toggle/update task status (`pending` ↔ `completed`)
- `DELETE /:id` — delete task

---

## Optional Bonus Endpoint
- `GET /api/console/overview` — single dashboard summary returning counts for tasks (pending/completed), contacts, notes, links, photos, videos, documents, scheduled emails, and bucket list progress.

---

## Recommended Build Order
1. **Batch 1 (Simple CRUD, no external services):** Contacts, Notes, Links, Bucket List, Tasks
2. **Batch 2 (Encrypted Vault):** Passwords, API Keys (shared tiny AES-256 helper in `src/utils/`)
3. **Batch 3 (Cloudinary Media):** Photo Storage, Videos (100MB limit), Documents (any type)
4. **Batch 4 (Email & Background Jobs):** Emails (Resend), Email Notifications (BullMQ + Redis worker)

Reply with any changes you want to endpoints, field names, or build order and we'll start implementing!
