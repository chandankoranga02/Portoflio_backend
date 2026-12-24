import Resume from "../../../models/Resume.js";
import { uploadToCloudinary } from "../../../config/cloudinary.js";

const updateResumeService = async (id, { title, url, isActive, file }) => {
  const resume = await Resume.findById(id);

  if (!resume) {
    return null;
  }

  if (file) {
    const uploaded = await uploadToCloudinary(file, "portfolio/resume");
    resume.url = uploaded.url;
  } else if (url !== undefined) {
    resume.url = url;
  }

  if (title !== undefined) {
    resume.title = title;
  }

  if (isActive !== undefined) {
    if (isActive) {
      await Resume.updateMany(
        { _id: { $ne: resume._id }, isActive: true },
        { isActive: false }
      );
    }
    resume.isActive = isActive;
  }

  await resume.save();
  return resume;
};

export default updateResumeService;
