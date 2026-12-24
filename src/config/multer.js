import multer from "multer";

const storage = multer.memoryStorage();

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/jpg",
];

const ALLOWED_DOCUMENT_TYPES = ["application/pdf"];

const ALLOWED_FILE_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOCUMENT_TYPES];

const createFileFilter = (allowedTypes, errorMessage) => (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(errorMessage), false);
  }
};

const createSingleUploadMiddleware = (multerInstance, fieldName, limitLabel) => {
  const single = multerInstance.single(fieldName);
  return (req, res, next) => {
    single(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            message: `File size exceeds the ${limitLabel} limit.`,
          });
        }
        return res.status(400).json({
          success: false,
          message: `File upload error: ${err.message}`,
        });
      } else if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || "Failed to process uploaded file.",
        });
      }
      next();
    });
  };
};

// Default uploader: accepts images and PDF documents (up to 10MB)
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: createFileFilter(
    ALLOWED_FILE_TYPES,
    "Invalid file type. Only JPEG, PNG, JPG, WebP images and PDF documents are allowed."
  ),
});

// Image uploader: accepts JPEG, PNG, JPG, WebP (up to 5MB)
const imageUpload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: createFileFilter(
    ALLOWED_IMAGE_TYPES,
    "Invalid file type. Only JPEG, PNG, JPG, and WebP images are allowed."
  ),
});

// Document uploader: accepts PDF documents (up to 10MB)
const documentUpload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: createFileFilter(
    ALLOWED_DOCUMENT_TYPES,
    "Invalid file type. Only PDF documents are allowed."
  ),
});

/**
 * Middleware wrapper for single image uploads (JPEG, PNG, JPG, WebP).
 */
export const uploadSingleImage = (fieldName = "image") =>
  createSingleUploadMiddleware(imageUpload, fieldName, "5MB");

/**
 * Middleware wrapper for single PDF document uploads.
 */
export const uploadSingleDocument = (fieldName = "file") =>
  createSingleUploadMiddleware(documentUpload, fieldName, "10MB");

/**
 * Middleware wrapper for single file uploads (images or PDF).
 */
export const uploadSingleFile = (fieldName = "file") =>
  createSingleUploadMiddleware(upload, fieldName, "10MB");

// Video uploader: accepts video files up to 100MB
const videoUpload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("video/")) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only video files are allowed."), false);
    }
  },
});

// Any-file uploader: accepts any datatype (up to 50MB) for Documents & Email attachments
const anyFileUpload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
});

/**
 * Middleware wrapper for single video uploads (max 100MB).
 */
export const uploadSingleVideo = (fieldName = "video") =>
  createSingleUploadMiddleware(videoUpload, fieldName, "100MB");

/**
 * Middleware wrapper for single document/file upload accepting any datatype (max 50MB).
 */
export const uploadSingleAnyFile = (fieldName = "file") =>
  createSingleUploadMiddleware(anyFileUpload, fieldName, "50MB");

/**
 * Middleware wrapper for multiple attachment uploads accepting any datatype (max 50MB each).
 */
export const uploadMultipleAnyFiles = (fieldName = "attachments", maxCount = 5) => {
  const multi = anyFileUpload.array(fieldName, maxCount);
  return (req, res, next) => {
    multi(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            message: "One of the uploaded files exceeds the 50MB limit.",
          });
        }
        return res.status(400).json({
          success: false,
          message: `File upload error: ${err.message}`,
        });
      } else if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || "Failed to process uploaded files.",
        });
      }
      next();
    });
  };
};

export default upload;