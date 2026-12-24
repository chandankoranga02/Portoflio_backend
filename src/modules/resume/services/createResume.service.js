import Resume from "../../../models/Resume.js";
import { uploadToCloudinary } from "../../../config/cloudinary.js";

const createResumeService = async ({ title, url, isActive = true, file }) => {
  let resumeUrl = url;

  if (file) {
    const uploaded = await uploadToCloudinary(file, "portfolio/resume");
    resumeUrl = uploaded.url;
  }

  if (isActive) {
    await Resume.updateMany({ isActive: true }, { isActive: false });
  }

  const resume = await Resume.create({
    title,
    url: resumeUrl,
    isActive,
  });

  return resume;
};

export default createResumeService;
